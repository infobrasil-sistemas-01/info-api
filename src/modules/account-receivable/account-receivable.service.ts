import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';
import { CreateAccountReceivableDto } from './dto/create-account-receivable.dto';
import { UpdateAccountReceivableDto } from './dto/update-account-receivable.dto';

const WRITABLE_RECEIVABLE_COLUMNS = [
  'REC_DOC',
  'CLI_CODIGO',
  'REC_DATAVENC',
  'REC_VALOR',
  'FPG_CODIGO',
  'LOJ_CODIGO',
  'REC_SITUACAO',
  'REC_DATALANC',
  'VEN_NUMERO',
  'PRE_CODIGO',
  'FUN_CODIGO',
  'DES_CODIGO',
  'MTC_CODIGO',
  'EVC_CODIGO',
  'PCC_CODIGODVP',
  'PCC_CODIGOCDP',
  'BAN_CONTA',
  'CBA_CONTA',
  'REC_DATAPAG',
  'REC_VALORPAGO',
  'REC_PORCONTA',
  'REC_VALORMULTA',
  'REC_VALORDESC',
  'REC_VALORJUROS',
  'REC_JUROS',
  'REC_VALORTARIFA',
  'REC_PERCDESCFINANCEIRO',
  'REC_VALORORIG',
  'REC_DATAVENCORIG',
  'REC_TIPODOC',
  'REC_DOCORIGEM',
  'REC_TIPOMOV',
  'REC_NUMNF',
  'REC_NUMPEDEXT',
  'REC_NUMOSEXT',
  'REC_MESREF',
  'REC_LOTE',
  'REC_CHEQUE',
  'REC_DATAEMISSAOCHQ',
  'REC_CARTAO',
  'REC_RESUMOCARTAO',
  'REC_NOSSONUMBANCOBOLETO',
  'REC_QRCODEPIX',
  'REC_IDCOBRANCA',
  'REC_URLFATURA',
  'REC_URLDOWNLOAD',
  'REC_ANTECIPADO',
  'REC_PROTESTO',
  'REC_INCOBRAVEL',
  'REC_COBRANCATERCEIROS',
  'REC_OBSERVACOES',
] as const;

@Injectable()
export class AccountReceivableService {
  private readonly logger = new Logger(AccountReceivableService.name);

  constructor(
    private readonly tenantConnectionService: TenantConnectionService,
  ) {}

  async get(
    credentialsId: string,
    storeId: number = 1,
    page: number = 1,
    pageSize: number = 100,
    clientId?: number,
    arId?: number,
    situation?: string,
    startDate?: string,
    endDate?: string,
  ) {
    let connection: any;
    const startTime = Date.now();
    connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      if (page < 1) {
        throw new BadRequestException('A página deve ser maior ou igual a 1');
      }

      if (page > 100) {
        throw new BadRequestException('A página deve ser menor ou igual a 100');
      }

      if (pageSize < 1) {
        throw new BadRequestException(
          'O tamanho da página deve ser maior ou igual a 1',
        );
      }

      if (!clientId && !arId && !situation && !startDate && !endDate) {
        throw new BadRequestException(
          'Pelo menos um filtro deve ser informado',
        );
      }

      if (situation) {
        if (situation != 'A' && situation != 'L') {
          throw new BadRequestException(
            'Situação inválida! Valores aceitos: A (Aberto) ou L (Liquidado)',
          );
        }
      }

      if (startDate) {
        const date = new Date(startDate);
        if (isNaN(date.getTime())) {
          throw new BadRequestException('Data inicial inválida');
        }
      }

      if (endDate) {
        const date = new Date(endDate);
        if (isNaN(date.getTime())) {
          throw new BadRequestException('Data final inválida');
        }
      }

      if (startDate && !endDate) {
        throw new BadRequestException(
          'Data final é obrigatória quando a data inicial é informada',
        );
      }

      if (!startDate && endDate) {
        throw new BadRequestException(
          'Data inicial é obrigatória quando a data final é informada',
        );
      }

      let query = `select FIRST ? SKIP ?
      cli.cli_codigo,
      cli.cli_nome,
      cli.cli_fone,
      cli.cli_celular,
      cli.cli_conceito,
      rec.rec_numero,
      rec.rec_situacao,
      rec.rec_datavenc,
      CAST(rec.rec_valor AS NUMERIC(15,2)) AS rec_valor
      from
      contasreceber rec
      inner join clientes cli on cli.cli_codigo= rec.cli_codigo
      WHERE cli.loj_codigo = ?`;

      let params: any[] = [pageSize, (page - 1) * pageSize, storeId];

      if (situation) {
        query += ` AND rec.rec_situacao = ?`;
        params.push(situation);
      }

      if (clientId) {
        query += ` AND rec.cli_codigo = ?`;
        params.push(clientId);
      }

      if (arId) {
        query += ` AND rec.rec_numero = ?`;
        params.push(arId);
      }

      if (startDate && endDate) {
        query += ` AND rec.rec_datavenc BETWEEN ? AND ?`;
        params.push(startDate, endDate);
      }

      query += ` ORDER BY rec.rec_datavenc DESC`;

      const queryStartTime = Date.now();
      const result = (await new Promise((resolve, reject) => {
        connection.query(query, params, (err: any, res: any) => {
          if (err) return reject(err);
          resolve(res);
        });
      })) as any[];

      const queryEndTime = Date.now();
      this.logger.log(
        `Busca de Contas a Receber executada. Tenant: ${credentialsId}, Filtros: ${JSON.stringify(
          {
            storeId,
            page,
            pageSize,
            clientId,
            arId,
            situation,
            startDate,
            endDate,
          },
        )}, Itens: ${result.length}, Tempo SQL: ${queryEndTime - queryStartTime}ms`,
      );

      return result;
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }

  async create(
    credentialsId: string,
    tokenStoreId: number | undefined,
    authType: string | undefined,
    usuCodigo: number | undefined,
    dto: CreateAccountReceivableDto,
  ) {
    if (
      authType === 'H2M' &&
      dto.LOJ_CODIGO !== undefined &&
      dto.LOJ_CODIGO !== tokenStoreId
    ) {
      throw new ForbiddenException(
        'Operador não autorizado a criar conta a receber para outra filial.',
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
          'SELECT GEN_ID(GEN_NUMEROREC, 1) AS ID FROM RDB$DATABASE',
        );
        const recNumero = Number(genRes?.[0]?.ID);

        const payload: Record<string, any> = {
          ...dto,
          LOJ_CODIGO: lojCodigo,
          REC_DATALANC: dto.REC_DATALANC ?? date,
          REC_VALORORIG: dto.REC_VALORORIG ?? dto.REC_VALOR,
          REC_DATAVENCORIG: dto.REC_DATAVENCORIG ?? dto.REC_DATAVENC,
        };

        const columns: string[] = ['REC_NUMERO'];
        const values: any[] = [recNumero];

        for (const col of WRITABLE_RECEIVABLE_COLUMNS) {
          if (payload[col] !== undefined) {
            columns.push(col);
            values.push(payload[col]);
          }
        }

        columns.push('REC_HORA', 'REC_DATAALTERACAO');
        values.push(time, date);

        if (usuCodigo != null) {
          columns.push('USU_CODIGO');
          values.push(usuCodigo);
        }

        const placeholders = columns.map(() => '?').join(', ');
        await this.queryDb(
          tx,
          `INSERT INTO CONTASRECEBER (${columns.join(', ')}) VALUES (${placeholders})`,
          values,
        );

        const created = await this.queryDb<any[]>(
          tx,
          `SELECT FIRST 1
             REC_NUMERO, REC_DOC, LOJ_CODIGO, CLI_CODIGO, FPG_CODIGO,
             REC_DATALANC, REC_DATAVENC, REC_DATAPAG, REC_SITUACAO,
             CAST(REC_VALOR AS NUMERIC(15,2)) AS REC_VALOR,
             CAST(REC_VALORORIG AS NUMERIC(15,2)) AS REC_VALORORIG,
             REC_DATAVENCORIG,
             CAST(REC_VALORPAGO AS NUMERIC(15,2)) AS REC_VALORPAGO,
             REC_OBSERVACOES, REC_DATAALTERACAO
           FROM CONTASRECEBER
           WHERE REC_NUMERO = ?`,
          [recNumero],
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
    dto: UpdateAccountReceivableDto,
  ) {
    if (
      authType === 'H2M' &&
      dto.LOJ_CODIGO !== undefined &&
      dto.LOJ_CODIGO !== tokenStoreId
    ) {
      throw new ForbiddenException(
        'Operador não autorizado a transferir conta a receber para outra filial.',
      );
    }

    const connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      const { date, time } = this.getNowInSaoPaulo();

      return await this.runInTransaction(connection, async (tx) => {
        const existing = await this.queryDb<any[]>(
          tx,
          'SELECT FIRST 1 REC_NUMERO, LOJ_CODIGO, REC_SITUACAO FROM CONTASRECEBER WHERE REC_NUMERO = ?',
          [id],
        );
        if (!existing || existing.length === 0) {
          throw new NotFoundException(
            `Conta a receber ${id} não encontrada.`,
          );
        }

        if (authType === 'H2M' && existing[0].LOJ_CODIGO !== tokenStoreId) {
          throw new ForbiddenException(
            'Operador não autorizado a alterar conta a receber de outra filial.',
          );
        }

        if (existing[0].REC_SITUACAO === 'L') {
          throw new ConflictException(
            'Título já liquidado não pode ser alterado.',
          );
        }

        const setClauses: string[] = [];
        const params: any[] = [];
        const payload = dto as Record<string, any>;

        for (const col of WRITABLE_RECEIVABLE_COLUMNS) {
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

        setClauses.push('REC_DATAALTERACAO = ?', 'REC_HORA = ?');
        params.push(date, time);

        if (usuCodigo != null) {
          setClauses.push('USU_CODIGO = ?');
          params.push(usuCodigo);
        }

        params.push(id);

        await this.queryDb(
          tx,
          `UPDATE CONTASRECEBER SET ${setClauses.join(', ')} WHERE REC_NUMERO = ?`,
          params,
        );

        const updated = await this.queryDb<any[]>(
          tx,
          `SELECT FIRST 1
             REC_NUMERO, REC_DOC, LOJ_CODIGO, CLI_CODIGO, FPG_CODIGO,
             REC_DATALANC, REC_DATAVENC, REC_DATAPAG, REC_SITUACAO,
             CAST(REC_VALOR AS NUMERIC(15,2)) AS REC_VALOR,
             CAST(REC_VALORORIG AS NUMERIC(15,2)) AS REC_VALORORIG,
             REC_DATAVENCORIG,
             CAST(REC_VALORPAGO AS NUMERIC(15,2)) AS REC_VALORPAGO,
             REC_OBSERVACOES, REC_DATAALTERACAO
           FROM CONTASRECEBER
           WHERE REC_NUMERO = ?`,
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
