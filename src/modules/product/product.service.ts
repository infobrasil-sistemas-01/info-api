import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';
import { PaginatedResponse } from 'src/common/pagination/paginated-response';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UpdateProductPricesDto } from './dto/update-product-prices.dto';

const WRITABLE_PRODUCT_COLUMNS = [
  'PRO_DESCRICAO',
  'PRO_DESCFISCAL',
  'GRU_CODIGO',
  'MAR_CODIGO',
  'CRE_CODIGO',
  'PRO_UNIDADE',
  'PRO_CODIGOBAR',
  'PRO_EAN',
  'PRO_REF',
  'PRO_EPS',
  'PRO_TAM',
  'PRO_COR',
  'COR_CODIGO',
  'PRO_EMBALAGEM',
  'PRO_VOLUMES',
  'PRO_GRADE',
  'PRO_SITUACAO',
  'PRO_TIPO',
  'PRO_TIPOITEM',
  'END_CODIGO',
  'GEN_CODIGO',
  'PRO_NCM',
  'PRO_TABELA',
  'PAT_CODIGO',
  'PRO_CONCENTRACAO',
  'PRO_APLICACAO',
  'PRO_OBS',
  'PRO_ESPECIFICACAO',
  'PRO_INFADICIONAIS',
  'PRO_PESO',
  'PRO_PESOLIQUIDO',
  'PRO_ALTURA',
  'PRO_LARGURA',
  'PRO_COMPRIMENTO',
  'PRO_CUBAGEM',
  'PRO_FRACIONADO',
  'PRO_KIT',
  'PRO_BALANCA',
  'PRO_MONTAGEM',
  'PRO_ECOMMERCE',
  'PRO_ATIVOCOMPRAR',
  'PRO_GARANTIAESTENDIDA',
  'PRO_PRAZOGARANTIA',
  'PRO_IAT',
  'PRO_IPPT',
  'PRO_ROTATIVIDADE',
  'PRO_SEGMENTO',
  'FAB_CODIGO',
  'PRO_LINK',
  'PRO_PRCCOMPRA',
  'PRO_PRCCOMPRAANT',
  'PRO_PRCCOMPRABRUTO',
  'PRO_PRCCOMPRAFISCAL',
  'PRO_PRCCOMPRALIQUIDO',
  'PRO_PRCTRANSFERENCIA',
  'PRO_CUSTOFISCAL',
  'PRO_PRCCUSTO',
  'PRO_PRCVENDALUCROZERO',
  'PRO_ICMS',
  'PRO_IPI',
  'PRO_REDUCAOICMS',
  'PRO_ICMSST',
  'PRO_MAVISTA',
  'PRO_MAPRAZO',
  'PRO_MARKUPMULTIPLICADOR',
  'PRO_MARKUPMULTIPLICADOR2',
] as const;

const WRITABLE_STOCK_PRICE_COLUMNS: string[] = [
  ...Array.from({ length: 12 }, (_, idx) => {
    const i = idx + 1;
    return [
      `PRO_PRECO${i}`,
      `PRO_PRECOP${i}`,
      `PRO_DESCONTO${i}`,
      `PRO_PERCDESC${i}`,
      `PRO_COMISSAO${i}`,
      `EST_QTDINI${i}`,
      `EST_QTDFIN${i}`,
    ];
  }).flat(),
  ...Array.from({ length: 4 }, (_, idx) => {
    const i = idx + 1;
    return [`PRO_PERCACRESC${i}`, `PRO_PRECOANT${i}`];
  }).flat(),
  'PRO_PRECOMINIMO',
  'PRO_PRCMEDIO',
  'PRO_COMISSAO',
  'PRO_RUA',
  'PRO_ENDERECO',
  'EST_DTINIPROMOCAO',
  'EST_DTFINPROMOCAO',
  'EST_HRINIPROMOCAO',
  'EST_HRFINPROMOCAO',
  'PRO_MODELOPROMOCIONAL',
  'COF_CODIGO',
  'PIS_CODIGO',
  'IPI_COD_ENT',
  'IPI_COD_SAI',
  'PIS_CODIGOENT',
  'COF_CODIGOENT',
  'CAP_CODIGO',
  'ICM_CODIGO',
  'PRO_IMPOSTO',
  'NAF_CFOP',
  'NAF_CFOPENT',
  'PRO_EMITEFISCO',
  'PRO_PERCIPI',
  'PRO_FCP',
  'PRO_PERCMVA',
  'TCS_CODIGO',
  'EST_ADREMCBS',
  'EST_ADREMIBS',
  'EST_PERCIS',
  'EST_PERCIBSMUN',
  'EST_PERCIBSUF',
  'EST_PERCCBS',
  'EST_PERCIBSSN',
  'EST_PERCCBSSN',
];

@Injectable()
export class ProductService {
  private readonly logger = new Logger(ProductService.name);

  constructor(
    private readonly tenantConnectionService: TenantConnectionService,
  ) {}

  async get(
    credentialsId: string,
    storeId: number,
    page: number = 1,
    pageSize: number = 100,
    priceTable: number = 1,
    group?: number,
    brand?: number,
    minStock?: number,
    search?: string,
    startDateAlteracao?: string,
    endDateAlteracao?: string,
    includeCount: boolean = false,
  ) {
    let connection: any;
    connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      if (page < 1) {
        throw new BadRequestException(
          'Page must be greater than or equal to 1',
        );
      }

      if (pageSize < 1) {
        throw new BadRequestException(
          'Page size must be greater than or equal to 1',
        );
      }

      if (priceTable < 1 || priceTable > 12) {
        throw new BadRequestException(
          'Tabela de preço inválida. Deve ser entre 1 e 12.',
        );
      }

      if (startDateAlteracao && endDateAlteracao) {
        if (new Date(startDateAlteracao) > new Date(endDateAlteracao)) {
          throw new BadRequestException(
            'Data inicial deve ser menor que a data final.',
          );
        }
      }

      const whereClauses: string[] = [];
      const filterParams: (number | string)[] = [storeId];

      if (group) {
        whereClauses.push('P.GRU_CODIGO = ?');
        filterParams.push(group);
      }

      if (brand) {
        whereClauses.push('P.MAR_CODIGO = ?');
        filterParams.push(brand);
      }

      if (minStock) {
        whereClauses.push('E.EST_ATUAL >= ?');
        filterParams.push(minStock);
      }

      if (search) {
        if (search.length < 3) {
          throw new BadRequestException(
            'Pesquisa precisa ter pelo menos 3 caracteres.',
          );
        }
        whereClauses.push('P.PRO_DESCRICAO LIKE ?');
        filterParams.push(`%${search}%`);
      }

      if (startDateAlteracao && endDateAlteracao) {
        whereClauses.push('E.EST_DTALTERACAO BETWEEN ? AND ?');
        filterParams.push(startDateAlteracao, endDateAlteracao);
      }

      const whereSql =
        whereClauses.length > 0 ? ` WHERE ${whereClauses.join(' AND ')}` : '';

      const query = `SELECT FIRST ? SKIP ? 
                      P.PRO_CODIGO, P.PRO_CODIGOBAR, P.PRO_DESCRICAO, P.PRO_UNIDADE, P.CRE_CODIGO, CR.CRE_NOME, M.MAR_CODIGO, M.MAR_DESCRICAO, G.GRU_CODIGO, G.GRU_DESCRICAO, E.EST_ATUAL, E.EST_APOIO, PRO_PRECO${priceTable} PRECO, E.EST_DTALTERACAO, P.PRO_PRCCOMPRA, P.PRO_PRCCUSTO, P.PRO_PRCCOMPRAFISCAL, P.PRO_CUSTOFISCAL
                      FROM produtos P 
                      INNER JOIN estoque E ON P.PRO_CODIGO = E.PRO_CODIGO AND E.LOJ_CODIGO = ?
                      LEFT JOIN marcas M ON P.MAR_CODIGO = M.MAR_CODIGO 
                      LEFT JOIN grupospro G ON P.GRU_CODIGO = G.GRU_CODIGO
                      LEFT JOIN credores CR ON P.CRE_CODIGO = CR.CRE_CODIGO${whereSql}
                      ORDER BY P.PRO_DESCRICAO`;

      const params = [pageSize, (page - 1) * pageSize, ...filterParams];

      const queryStartTime = Date.now();
      const result: any = await new Promise((resolve, reject) => {
        connection.query(query, params, (err: any, res: any) => {
          if (err) return reject(err);
          resolve(res);
        });
      });
      const queryEndTime = Date.now();

      let total: number | undefined = undefined;

      if (includeCount) {
        const countQuery = `SELECT COUNT(*) AS TOTAL
                      FROM produtos P 
                      INNER JOIN estoque E ON P.PRO_CODIGO = E.PRO_CODIGO AND E.LOJ_CODIGO = ?
                      LEFT JOIN marcas M ON P.MAR_CODIGO = M.MAR_CODIGO 
                      LEFT JOIN grupospro G ON P.GRU_CODIGO = G.GRU_CODIGO${whereSql}`;

        const countRes: any = await new Promise((resolve, reject) => {
          connection.query(countQuery, filterParams, (err: any, res: any) => {
            if (err) return reject(err);
            resolve(res);
          });
        });

        const rawTotal =
          countRes?.[0]?.TOTAL ??
          countRes?.[0]?.total ??
          countRes?.[0]?.COUNT ??
          0;
        total = Number(rawTotal);
      }

      this.logger.log(
        `Busca de produtos executada. Tenant: ${credentialsId}, Filtros: ${JSON.stringify(
          {
            storeId,
            page,
            pageSize,
            priceTable,
            group,
            brand,
            minStock,
            search,
            includeCount,
            total,
          },
        )}, Itens: ${Array.isArray(result) ? result.length : result ? 1 : 0}, Tempo SQL: ${
          queryEndTime - queryStartTime
        }ms`,
      );

      return new PaginatedResponse(
        Array.isArray(result) ? result : [],
        total,
        page,
        pageSize,
      );
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  async getById(
    credentialsId: string,
    storeId: number = 1,
    id: number | string,
    priceTable: number = 1,
  ) {
    let connection: any;
    connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      const safePriceTable =
        Number(priceTable) >= 1 && Number(priceTable) <= 12
          ? Math.floor(Number(priceTable))
          : 1;

      const query = `SELECT
                      P.PRO_CODIGO, P.PRO_CODIGOBAR, P.PRO_UNIDADE, P.CRE_CODIGO, CR.CRE_NOME, P.PRO_PRCCOMPRA, P.PRO_PRCCUSTO, P.PRO_PRCCOMPRAFISCAL, P.PRO_CUSTOFISCAL,
                      E.PRO_PRECO1,
                      COALESCE(E.PRO_PRECO${safePriceTable}, E.PRO_PRECO1, 0) AS PRO_PRECO_TABELA
                      FROM produtos P
                      LEFT JOIN estoque E ON P.PRO_CODIGO = E.PRO_CODIGO AND E.LOJ_CODIGO = ?
                      LEFT JOIN credores CR ON P.CRE_CODIGO = CR.CRE_CODIGO
                      WHERE P.PRO_CODIGO = ?`;
      const params = [storeId, String(id).trim()];

      const queryStartTime = Date.now();
      const result = (await new Promise((resolve, reject) => {
        connection.query(query, params, (err: any, res: any) => {
          if (err) return reject(err);
          resolve(res[0]);
        });
      })) as any;
      const queryEndTime = Date.now();

      this.logger.log(
        `Busca de produto por ID executada. Tenant: ${credentialsId}, Filtros: ${JSON.stringify(
          { storeId, id },
        )}, Itens: ${result ? 1 : 0}, Tempo SQL: ${queryEndTime - queryStartTime}ms`,
      );

      return result;
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  async getUnique(
    credentialsId: string,
    store_id: number = 1,
    id?: number,
    codigoBar?: number,
    priceTable: number = 1,
  ) {
    let connection: any;
    connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      let query = `SELECT
                      P.PRO_CODIGO, P.PRO_CODIGOBAR, P.PRO_DESCRICAO, P.PRO_UNIDADE, P.CRE_CODIGO, CR.CRE_NOME, M.MAR_CODIGO, M.MAR_DESCRICAO, G.GRU_CODIGO, G.GRU_DESCRICAO, E.EST_ATUAL, E.EST_APOIO, PRO_PRECO${priceTable} PRECO, E.EST_DTALTERACAO, P.PRO_PRCCOMPRA, P.PRO_PRCCUSTO, P.PRO_PRCCOMPRAFISCAL, P.PRO_CUSTOFISCAL,
                      P.PRO_ESPECIFICACAO, P.PRO_ALTURA, P.PRO_LARGURA, P.PRO_COMPRIMENTO, P.PRO_PESO, P.PRO_COR
                      FROM produtos P 
                      INNER JOIN estoque E ON P.PRO_CODIGO = E.PRO_CODIGO AND E.LOJ_CODIGO = ?
                      LEFT JOIN marcas M ON P.MAR_CODIGO = M.MAR_CODIGO 
                      LEFT JOIN grupospro G ON P.GRU_CODIGO = G.GRU_CODIGO
                      LEFT JOIN credores CR ON P.CRE_CODIGO = CR.CRE_CODIGO`;
      let params = [store_id];

      if (!id && !codigoBar) {
        throw new BadRequestException(
          'É necessário informar o ID ou o Código de Barras.',
        );
      }

      if (id) {
        query += ` WHERE P.PRO_CODIGO = ?`;
        params.push(id);
      }

      if (codigoBar) {
        query += id ? ` AND` : ` WHERE`;
        query += ` P.PRO_CODIGOBAR = ?`;
        params.push(codigoBar);
      }

      const queryStartTime = Date.now();
      const result = (await new Promise((resolve, reject) => {
        connection.query(query, params, (err: any, res: any) => {
          if (err) return reject(err);
          resolve(res[0]);
        });
      })) as any;
      const queryEndTime = Date.now();

      this.logger.log(
        `Busca única de produto executada. Tenant: ${credentialsId}, Filtros: ${JSON.stringify(
          { store_id, id, codigoBar },
        )}, Itens: ${result ? 1 : 0}, Tempo SQL: ${queryEndTime - queryStartTime}ms`,
      );

      return result;
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  async getStock(
    credentialsId: string,
    page: number = 1,
    pageSize: number = 50,
    storeId?: number,
    search?: string,
    startDateAlteracao?: string,
    endDateAlteracao?: string,
    includeCount: boolean = false,
  ) {
    let connection: any;
    connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      if (page < 1) {
        throw new BadRequestException(
          'Page must be greater than or equal to 1',
        );
      }

      if (pageSize < 1) {
        throw new BadRequestException(
          'Page size must be greater than or equal to 1',
        );
      }

      if (startDateAlteracao && endDateAlteracao) {
        if (new Date(startDateAlteracao) > new Date(endDateAlteracao)) {
          throw new BadRequestException(
            'Data inicial deve ser menor que a data final.',
          );
        }
      }

      const whereClauses: string[] = [];
      const filterParams: (number | string)[] = [];

      if (search) {
        if (search.length < 3) {
          throw new BadRequestException(
            'Pesquisa precisa ter pelo menos 3 caracteres.',
          );
        }
        whereClauses.push('P.PRO_DESCRICAO LIKE ?');
        filterParams.push(`%${search}%`);
      }

      if (startDateAlteracao && endDateAlteracao) {
        whereClauses.push('P.PRO_DATAALTERACAO BETWEEN ? AND ?');
        filterParams.push(startDateAlteracao, endDateAlteracao);
      }

      const whereSql =
        whereClauses.length > 0 ? ` WHERE ${whereClauses.join(' AND ')}` : '';

      const productsQuery = `SELECT FIRST ? SKIP ?
                              P.PRO_CODIGO, P.PRO_CODIGOBAR, P.PRO_DESCRICAO
                              FROM produtos P${whereSql}
                              ORDER BY P.PRO_DESCRICAO`;

      const params = [pageSize, (page - 1) * pageSize, ...filterParams];

      const queryStartTime = Date.now();
      const products: any = await new Promise((resolve, reject) => {
        connection.query(productsQuery, params, (err: any, res: any) => {
          if (err) return reject(err);
          resolve(res);
        });
      });

      let total: number | undefined = undefined;

      if (includeCount) {
        const countQuery = `SELECT COUNT(*) AS TOTAL FROM produtos P${whereSql}`;
        const countRes: any = await new Promise((resolve, reject) => {
          connection.query(countQuery, filterParams, (err: any, res: any) => {
            if (err) return reject(err);
            resolve(res);
          });
        });

        const rawTotal =
          countRes?.[0]?.TOTAL ??
          countRes?.[0]?.total ??
          countRes?.[0]?.COUNT ??
          0;
        total = Number(rawTotal);
      }

      const productList = Array.isArray(products) ? products : [];

      if (productList.length === 0) {
        const queryEndTime = Date.now();
        this.logger.log(
          `Busca de estoque de produtos executada. Tenant: ${credentialsId}, Filtros: ${JSON.stringify(
            {
              page,
              pageSize,
              storeId,
              search,
              startDateAlteracao,
              endDateAlteracao,
              total,
            },
          )}, Itens: 0, Tempo SQL: ${queryEndTime - queryStartTime}ms`,
        );
        return new PaginatedResponse([], total, page, pageSize);
      }

      // Fase 2: Busca estoques em lote
      const proCodigos = productList.map((p) => String(p.PRO_CODIGO).trim());
      const inPlaceholders = proCodigos.map(() => '?').join(',');

      const stockParams: (string | number)[] = [...proCodigos];
      let stockStoreFilter = '';
      if (storeId) {
        stockStoreFilter = ' AND E.LOJ_CODIGO = ?';
        stockParams.push(storeId);
      }

      const stockQuery = `SELECT
                            E.PRO_CODIGO, E.LOJ_CODIGO, E.EST_ATUAL, E.EST_APOIO
                            FROM estoque E
                            WHERE E.PRO_CODIGO IN (${inPlaceholders})${stockStoreFilter}
                            ORDER BY E.LOJ_CODIGO`;

      const stockRows: any = await new Promise((resolve, reject) => {
        connection.query(stockQuery, stockParams, (err: any, res: any) => {
          if (err) return reject(err);
          resolve(res);
        });
      });

      const stocksByProduct = new Map<string, any[]>();
      if (Array.isArray(stockRows)) {
        for (const row of stockRows) {
          const key = String(row.PRO_CODIGO).trim();
          if (!stocksByProduct.has(key)) {
            stocksByProduct.set(key, []);
          }
          stocksByProduct.get(key)!.push({
            LOJ_CODIGO: row.LOJ_CODIGO,
            EST_ATUAL: row.EST_ATUAL != null ? Number(row.EST_ATUAL) : 0,
            EST_APOIO: row.EST_APOIO != null ? Number(row.EST_APOIO) : 0,
          });
        }
      }

      const result = productList.map((p) => ({
        PRO_CODIGO: p.PRO_CODIGO,
        PRO_CODIGOBAR: p.PRO_CODIGOBAR,
        PRO_DESCRICAO: p.PRO_DESCRICAO,
        STOCKS: stocksByProduct.get(String(p.PRO_CODIGO).trim()) || [],
      }));

      const queryEndTime = Date.now();
      this.logger.log(
        `Busca de estoque de produtos executada. Tenant: ${credentialsId}, Filtros: ${JSON.stringify(
          {
            page,
            pageSize,
            storeId,
            search,
            startDateAlteracao,
            endDateAlteracao,
            total,
          },
        )}, Itens: ${result.length}, Tempo SQL: ${queryEndTime - queryStartTime}ms`,
      );

      return new PaginatedResponse(result, total, page, pageSize);
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  async create(
    credentialsId: string,
    operatorId: number | undefined,
    dto: CreateProductDto,
  ) {
    const connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      const { date, time } = this.getNowInSaoPaulo();

      return await this.runInTransaction(connection, async (tx) => {
        let proCodigo: string;

        if (dto.PRO_CODIGO) {
          const existing = await this.queryDb<any[]>(
            tx,
            'SELECT FIRST 1 PRO_CODIGO FROM PRODUTOS WHERE PRO_CODIGO = ?',
            [dto.PRO_CODIGO],
          );
          if (existing?.length > 0) {
            throw new ConflictException(
              `Produto com código ${dto.PRO_CODIGO} já existe.`,
            );
          }
          proCodigo = dto.PRO_CODIGO;
        } else {
          const genRes = await this.queryDb<any[]>(
            tx,
            'SELECT GEN_ID(GEN_CODIGOPRO, 1) AS ID FROM RDB$DATABASE',
          );
          proCodigo = String(genRes?.[0]?.ID);
        }

        const payload: Record<string, any> = {
          ...dto,
          PRO_DESCFISCAL:
            dto.PRO_DESCFISCAL ?? dto.PRO_DESCRICAO.slice(0, 300),
        };

        const columns: string[] = ['PRO_CODIGO'];
        const values: any[] = [proCodigo];

        for (const col of WRITABLE_PRODUCT_COLUMNS) {
          if (payload[col] !== undefined) {
            columns.push(col);
            values.push(payload[col]);
          }
        }

        columns.push('PRO_DATACADASTRO', 'PRO_DATAALTERACAO', 'PRO_HORA');
        values.push(date, date, time);

        if (operatorId != null) {
          columns.push('USU_CODIGO');
          values.push(operatorId);
        }

        const placeholders = columns.map(() => '?').join(', ');
        await this.queryDb(
          tx,
          `INSERT INTO PRODUTOS (${columns.join(', ')}) VALUES (${placeholders})`,
          values,
        );

        const created = await this.queryDb<any[]>(
          tx,
          `SELECT FIRST 1
             PRO_CODIGO, PRO_DESCRICAO, PRO_DESCFISCAL, GRU_CODIGO, MAR_CODIGO,
             CRE_CODIGO, PRO_SITUACAO, PRO_UNIDADE, PRO_CODIGOBAR,
             PRO_PRCCOMPRA, PRO_PRCCUSTO, PRO_DATACADASTRO, PRO_DATAALTERACAO
           FROM PRODUTOS
           WHERE PRO_CODIGO = ?`,
          [proCodigo],
        );

        return created?.[0];
      });
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  async update(
    credentialsId: string,
    operatorId: number | undefined,
    id: string,
    dto: UpdateProductDto,
  ) {
    const proCodigo = id.trim();
    if (!proCodigo || proCodigo.length > 14) {
      throw new BadRequestException('Código do produto inválido.');
    }

    const connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      const { date, time } = this.getNowInSaoPaulo();

      return await this.runInTransaction(connection, async (tx) => {
        const existing = await this.queryDb<any[]>(
          tx,
          'SELECT FIRST 1 PRO_CODIGO FROM PRODUTOS WHERE PRO_CODIGO = ?',
          [proCodigo],
        );
        if (!existing || existing.length === 0) {
          throw new NotFoundException(`Produto ${proCodigo} não encontrado.`);
        }

        const setClauses: string[] = [];
        const params: any[] = [];
        const payload = dto as Record<string, any>;

        for (const col of WRITABLE_PRODUCT_COLUMNS) {
          if (payload[col] !== undefined) {
            setClauses.push(`${col} = ?`);
            params.push(payload[col]);
          }
        }

        if (setClauses.length === 0) {
          throw new BadRequestException(
            'Nenhum campo válido informado para atualização.',
          );
        }

        setClauses.push('PRO_DATAALTERACAO = ?', 'PRO_HORA = ?');
        params.push(date, time);

        if (operatorId != null) {
          setClauses.push('USU_CODIGO = ?');
          params.push(operatorId);
        }

        params.push(proCodigo);

        await this.queryDb(
          tx,
          `UPDATE PRODUTOS SET ${setClauses.join(', ')} WHERE PRO_CODIGO = ?`,
          params,
        );

        const updated = await this.queryDb<any[]>(
          tx,
          `SELECT FIRST 1
             PRO_CODIGO, PRO_DESCRICAO, PRO_DESCFISCAL, GRU_CODIGO, MAR_CODIGO,
             CRE_CODIGO, PRO_SITUACAO, PRO_UNIDADE, PRO_CODIGOBAR,
             PRO_PRCCOMPRA, PRO_PRCCUSTO, PRO_DATACADASTRO, PRO_DATAALTERACAO
           FROM PRODUTOS
           WHERE PRO_CODIGO = ?`,
          [proCodigo],
        );

        return updated?.[0];
      });
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  async updatePrices(
    credentialsId: string,
    tokenStoreId: number | undefined,
    authType: string | undefined,
    operatorId: number | undefined,
    id: string,
    dto: UpdateProductPricesDto,
  ) {
    const proCodigo = id.trim();
    if (!proCodigo || proCodigo.length > 14) {
      throw new BadRequestException('Código do produto inválido.');
    }

    if (authType === 'H2M') {
      for (const item of dto.PRECOS) {
        if (item.LOJ_CODIGO !== tokenStoreId) {
          throw new ForbiddenException(
            'Operador não autorizado a alterar preços de outra filial.',
          );
        }
      }
    }

    const connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      const { date } = this.getNowInSaoPaulo();

      return await this.runInTransaction(connection, async (tx) => {
        const existingProduct = await this.queryDb<any[]>(
          tx,
          'SELECT FIRST 1 PRO_CODIGO FROM PRODUTOS WHERE PRO_CODIGO = ?',
          [proCodigo],
        );
        if (!existingProduct || existingProduct.length === 0) {
          throw new NotFoundException(`Produto ${proCodigo} não encontrado.`);
        }

        const updatedStores: any[] = [];

        for (const item of dto.PRECOS) {
          const storeRow = await this.queryDb<any[]>(
            tx,
            'SELECT FIRST 1 EST_NUMERO FROM ESTOQUE WHERE PRO_CODIGO = ? AND LOJ_CODIGO = ?',
            [proCodigo, item.LOJ_CODIGO],
          );
          if (!storeRow || storeRow.length === 0) {
            throw new NotFoundException(
              `Registro de estoque não encontrado para o produto ${proCodigo} na loja ${item.LOJ_CODIGO}.`,
            );
          }

          const setClauses: string[] = [];
          const params: any[] = [];
          const payload = item as Record<string, any>;

          for (const col of WRITABLE_STOCK_PRICE_COLUMNS) {
            if (payload[col] !== undefined) {
              setClauses.push(`${col} = ?`);
              params.push(payload[col]);
            }
          }

          if (setClauses.length === 0) {
            throw new BadRequestException(
              `Nenhum campo de preço ou configuração informado para a loja ${item.LOJ_CODIGO}.`,
            );
          }

          setClauses.push('EST_DTALTERACAO = ?');
          params.push(date);

          if (operatorId != null) {
            setClauses.push('USU_CODIGO = ?');
            params.push(operatorId);
          }

          params.push(proCodigo, item.LOJ_CODIGO);

          await this.queryDb(
            tx,
            `UPDATE ESTOQUE SET ${setClauses.join(', ')} WHERE PRO_CODIGO = ? AND LOJ_CODIGO = ?`,
            params,
          );

          const refreshed = await this.queryDb<any[]>(
            tx,
            `SELECT FIRST 1
               LOJ_CODIGO, PRO_PRECO1, PRO_PRECO2, PRO_PRECO3, PRO_PRECO4,
               PRO_PRECOMINIMO, EST_DTALTERACAO
             FROM ESTOQUE
             WHERE PRO_CODIGO = ? AND LOJ_CODIGO = ?`,
            [proCodigo, item.LOJ_CODIGO],
          );

          updatedStores.push(
            refreshed?.[0] ?? {
              LOJ_CODIGO: item.LOJ_CODIGO,
              EST_DTALTERACAO: date,
            },
          );
        }

        return {
          PRO_CODIGO: proCodigo,
          PRECOS: updatedStores,
        };
      });
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  private getNowInSaoPaulo(): { date: string; time: string } {
    const now = new Date();
    const date = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(now);
    const time = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now);
    return { date, time };
  }

  private queryDb<T = any>(
    executor: any,
    sql: string,
    params: any[] = [],
  ): Promise<T> {
    return new Promise((resolve, reject) => {
      executor.query(sql, params, (err: any, res: any) => {
        if (err) return reject(err);
        resolve(res);
      });
    });
  }

  private runInTransaction<T>(
    connection: any,
    fn: (transaction: any) => Promise<T>,
  ): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const startTx =
        (connection as any).startTransaction || (connection as any).transaction;
      startTx.call(connection, async (transErr: any, transaction: any) => {
        if (transErr) return reject(transErr);

        try {
          const result = await fn(transaction);
          transaction.commit((commitErr: any) => {
            if (commitErr) {
              return transaction.rollback(() => reject(commitErr));
            }
            resolve(result);
          });
        } catch (txErr) {
          transaction.rollback(() => reject(txErr));
        }
      });
    });
  }
}
