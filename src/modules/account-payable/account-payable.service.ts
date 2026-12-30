import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateAccountPayableDto } from './dto/create-account-payable.dto';
import { UpdateAccountPayableDto } from './dto/update-account-payable.dto';

const WRITABLE_PAYABLE_COLUMNS = [
  'CRE_CODIGO',
  'PAG_VALOR',
  'PAG_DATAVENC',
  'FPG_CODIGO',
  'LOJ_CODIGO',
  'PAG_SITUACAO',
  'PAG_DATAMOV',
  'PAG_TOTAL',
  'CEN_CODIGO',
  'PED_NUMERO',
  'ODS_NUMERO',
  'EVC_CODIGO',
  'PCC_CODIGODVP',
  'PCC_CODIGOCDP',
  'BEM_NUMERO',
  'BEN_CODIGO',
  'PAG_DOCUMENTO',
  'PAG_TITULO',
  'PAG_NF',
  'PAG_TIPODOC',
  'PAG_HISTORICO',
  'PAG_OBS',
  'PAG_LOTE',
  'BAN_CONTA',
  'PAG_DATAPAG',
  'PAG_DATACOMPETENCIA',
  'PAG_PORCONTA',
  'PAG_VALORTESOURARIA',
  'PAG_VALORBANCO',
  'PAG_VALORTESOURARIACHEQUE',
  'PAG_VRDESCACRESC',
  'PAG_VALORACRESCIMO',
  'PAG_VALORMULTA',
  'PAG_CHEQUE',
  'PAG_PENDENCIA',
  'PAG_PROVISAOCONTABIL',
] as const;

@Injectable()
export class AccountPayableService {
  private readonly logger = new Logger(AccountPayableService.name);

  constructor(
    private readonly tenantConnectionService: TenantConnectionService,
  ) {}

  async get(
    credentialsId: string,
    page: number = 1,
    pageSize: number = 100,
    storeId?: number,
    supplierId?: number,
    situation?: string,
    startDate?: string,
    endDate?: string,
    costCenterId?: number,
    paymentStartDate?: string,
    paymentEndDate?: string,
  ) {
    let connection: any;
    connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      let query = `SELECT FIRST ? SKIP ? 
                   CP.PAG_NUMERO, CP.PAG_TITULO, CP.PAG_DOCUMENTO, CP.PAG_NF, CP.CEN_CODIGO, CC.CEN_DESCRICAO, CP.CRE_CODIGO, C.CRE_NOME, CAST(CP.PAG_VALOR AS NUMERIC(15,2)) as PAG_VALOR, CP.PAG_SITUACAO, CP.PAG_DATAVENC, CP.PAG_DATAPAG 
                   FROM contaspagar CP INNER JOIN credores C ON CP.CRE_CODIGO = C.CRE_CODIGO LEFT JOIN centros CC ON CP.CEN_CODIGO = CC.CEN_CODIGO WHERE 1=1`;
      let params: any[] = [pageSize, (page - 1) * pageSize];

      if (storeId) {
        query += ' AND CP.LOJ_CODIGO = ?';
        params.push(storeId);
      }

      if (supplierId) {
        query += ' AND CP.CRE_CODIGO = ?';
        params.push(supplierId);
      }

      if (costCenterId !== undefined) {
        query += ' AND CP.CEN_CODIGO = ?';
        params.push(costCenterId);
      }

      if (situation) {
        if (situation !== 'A' && situation !== 'L') {
          throw new BadRequestException(
            'Situação inválida! Valores aceitos: A ou L',
          );
        }
        query += ' AND PAG_SITUACAO = ?';
        params.push(situation);
      }

      if (startDate && endDate) {
        query += ' AND PAG_DATAVENC BETWEEN ? AND ?';
        params.push(startDate, endDate);
      } else if (startDate || endDate) {
        throw new BadRequestException(
          'Informe startDate e endDate juntos para filtrar por data de vencimento.',
        );
      }

      if (paymentStartDate && paymentEndDate) {
        query += ' AND CP.PAG_DATAPAG BETWEEN ? AND ?';
        params.push(paymentStartDate, paymentEndDate);
      } else if (paymentStartDate || paymentEndDate) {
        throw new BadRequestException(
          'Informe paymentStartDate e paymentEndDate juntos para filtrar por data de pagamento.',
        );
      }

      const queryStartTime = Date.now();
      const result = await new Promise((resolve, reject) => {
        connection.query(query, params, (err: any, res: any) => {
          if (err) return reject(err);
          resolve(res);
        });
      });
      const queryEndTime = Date.now();

      this.logger.log(
        `Busca de contas a pagar executada. Tenant: ${credentialsId}, Filtros: ${JSON.stringify(
          {
            page,
            pageSize,
            storeId,
            supplierId,
            situation,
            startDate,
            endDate,
          },
        )}, Itens: ${Array.isArray(result) ? result.length : result ? 1 : 0}, Tempo SQL: ${
          queryEndTime - queryStartTime
        }ms`,
      );

      return result;
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  async getById(credentialsId: string, id: number) {
    let connection: any;
    connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      const query = `SELECT 
        CP.PAG_NUMERO, 
        CP.PAG_TITULO,
        CP.PAG_NF,
        CP.LOJ_CODIGO, 
        CP.CEN_CODIGO, 
        CC.CEN_DESCRICAO,
        CP.CRE_CODIGO, 
        C.CRE_NOME,
        CP.FPG_CODIGO, 
        CP.BAN_CONTA, 
        CP.PAG_DOCUMENTO, 
        CAST(CP.PAG_PORCONTA AS NUMERIC(15,2)) as PAG_PORCONTA, 
        CAST(CP.PAG_VALOR AS NUMERIC(15,2)) as PAG_VALOR, 
        CP.PAG_SITUACAO, 
        CP.PAG_HISTORICO, 
        CP.PAG_DATAMOV, 
        CP.PAG_DATAVENC, 
        CP.PAG_DATAPAG, 
        CAST(CP.PAG_VALORTESOURARIA AS NUMERIC(15,2)) as PAG_VALORTESOURARIA, 
        CAST(CP.PAG_VALORBANCO AS NUMERIC(15,2)) as PAG_VALORBANCO, 
        CAST(CP.PAG_TOTAL AS NUMERIC(15,2)) as PAG_TOTAL 
      FROM contaspagar CP INNER JOIN credores C ON CP.CRE_CODIGO = C.CRE_CODIGO LEFT JOIN centros CC ON CP.CEN_CODIGO = CC.CEN_CODIGO WHERE CP.PAG_NUMERO = ?`;

      const params = [id];

      const result = await new Promise<any[]>((resolve, reject) => {
        connection.query(query, params, (err: any, res: any) => {
          if (err) return reject(err);
          resolve(res);
        });
      });

      if (!result || result.length === 0) {
        throw new NotFoundException('Conta a pagar não encontrada');
      }

      return result[0];
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  async create(
    credentialsId: string,
    tokenStoreId: number | undefined,
    authType: string | undefined,
    usuCodigo: number | undefined,
    dto: CreateAccountPayableDto,
  ) {
    if (
      authType === 'H2M' &&
      dto.LOJ_CODIGO !== undefined &&
      dto.LOJ_CODIGO !== tokenStoreId
    ) {
      throw new ForbiddenException(
        'Operador não autorizado a criar conta a pagar para outra filial.',
      );
    }

    const lojCodigo =
      authType === 'H2M'
        ? tokenStoreId || 1
        : (dto.LOJ_CODIGO ?? tokenStoreId ?? 1);

    const connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      const { date, time } = this.getNowInSaoPaulo();

      return await this.runInTransaction(connection, async (tx) => {
        const genRes = await this.queryDb<any[]>(
          tx,
          'SELECT GEN_ID(GEN_NUMEROPAG, 1) AS ID FROM RDB$DATABASE',
        );
        const pagNumero = Number(genRes?.[0]?.ID);

        const pagDataMov = dto.PAG_DATAMOV ?? date;
        const calculatedTotal = Number(
          (
            dto.PAG_VALOR +
            (dto.PAG_VALORACRESCIMO ?? 0) +
            (dto.PAG_VALORMULTA ?? 0) -
            (dto.PAG_VRDESCACRESC ?? 0)
          ).toFixed(2),
        );

        const payload: Record<string, any> = {
          ...dto,
          LOJ_CODIGO: lojCodigo,
          PAG_DATAMOV: pagDataMov,
          PAG_DATACOMPETENCIA: dto.PAG_DATACOMPETENCIA ?? pagDataMov,
          PAG_TOTAL: dto.PAG_TOTAL ?? calculatedTotal,
        };

        const columns: string[] = ['PAG_NUMERO'];
        const values: any[] = [pagNumero];

        for (const col of WRITABLE_PAYABLE_COLUMNS) {
          if (payload[col] !== undefined) {
            columns.push(col);
            values.push(payload[col]);
          }
        }

        columns.push('PAG_HORA', 'PAG_DATAALTERACAO');
        values.push(time, date);

        if (usuCodigo != null) {
          columns.push('USU_CODIGO');
          values.push(usuCodigo);
        }

        const placeholders = columns.map(() => '?').join(', ');
        await this.queryDb(
          tx,
          `INSERT INTO CONTASPAGAR (${columns.join(', ')}) VALUES (${placeholders})`,
          values,
        );

        const created = await this.queryDb<any[]>(
          tx,
          `SELECT FIRST 1
             PAG_NUMERO, LOJ_CODIGO, CRE_CODIGO, FPG_CODIGO,
             PAG_DOCUMENTO, PAG_HISTORICO, PAG_DATAMOV, PAG_DATACOMPETENCIA,
             PAG_DATAVENC, PAG_DATAPAG, PAG_SITUACAO,
             CAST(PAG_VALOR AS NUMERIC(15,2)) AS PAG_VALOR,
             CAST(PAG_TOTAL AS NUMERIC(15,2)) AS PAG_TOTAL,
             PAG_OBS, PAG_DATAALTERACAO
           FROM CONTASPAGAR
           WHERE PAG_NUMERO = ?`,
          [pagNumero],
        );

        return created?.[0];
      });
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  async update(
    credentialsId: string,
    tokenStoreId: number | undefined,
    authType: string | undefined,
    usuCodigo: number | undefined,
    id: number,
    dto: UpdateAccountPayableDto,
  ) {
    if (
      authType === 'H2M' &&
      dto.LOJ_CODIGO !== undefined &&
      dto.LOJ_CODIGO !== tokenStoreId
    ) {
      throw new ForbiddenException(
        'Operador não autorizado a transferir conta a pagar para outra filial.',
      );
    }

    const connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      const { date, time } = this.getNowInSaoPaulo();

      return await this.runInTransaction(connection, async (tx) => {
        const existing = await this.queryDb<any[]>(
          tx,
          'SELECT FIRST 1 PAG_NUMERO, LOJ_CODIGO, PAG_SITUACAO FROM CONTASPAGAR WHERE PAG_NUMERO = ?',
          [id],
        );
        if (!existing || existing.length === 0) {
          throw new NotFoundException(`Conta a pagar ${id} não encontrada.`);
        }

        if (authType === 'H2M' && existing[0].LOJ_CODIGO !== tokenStoreId) {
          throw new ForbiddenException(
            'Operador não autorizado a alterar conta a pagar de outra filial.',
          );
        }

        if (existing[0].PAG_SITUACAO === 'L') {
          throw new ConflictException(
            'Título já liquidado não pode ser alterado.',
          );
        }

        const setClauses: string[] = [];
        const params: any[] = [];
        const payload = dto as Record<string, any>;

        for (const col of WRITABLE_PAYABLE_COLUMNS) {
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

        setClauses.push('PAG_DATAALTERACAO = ?', 'PAG_HORA = ?');
        params.push(date, time);

        if (usuCodigo != null) {
          setClauses.push('USU_CODIGO = ?');
          params.push(usuCodigo);
        }

        params.push(id);

        await this.queryDb(
          tx,
          `UPDATE CONTASPAGAR SET ${setClauses.join(', ')} WHERE PAG_NUMERO = ?`,
          params,
        );

        const updated = await this.queryDb<any[]>(
          tx,
          `SELECT FIRST 1
             PAG_NUMERO, LOJ_CODIGO, CRE_CODIGO, FPG_CODIGO,
             PAG_DOCUMENTO, PAG_HISTORICO, PAG_DATAMOV, PAG_DATACOMPETENCIA,
             PAG_DATAVENC, PAG_DATAPAG, PAG_SITUACAO,
             CAST(PAG_VALOR AS NUMERIC(15,2)) AS PAG_VALOR,
             CAST(PAG_TOTAL AS NUMERIC(15,2)) AS PAG_TOTAL,
             PAG_OBS, PAG_DATAALTERACAO
           FROM CONTASPAGAR
           WHERE PAG_NUMERO = ?`,
          [id],
        );

        return updated?.[0];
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
