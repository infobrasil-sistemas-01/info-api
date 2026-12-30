import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { PaginatedResponse } from 'src/common/pagination/paginated-response';
import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';

@Injectable()
export class CostCenterService {
  private readonly logger = new Logger(CostCenterService.name);

  constructor(
    private readonly tenantConnectionService: TenantConnectionService,
  ) {}

  async get(
    credentialsId: string,
    page: number = 1,
    pageSize: number = 100,
    search?: string,
    situation?: 'A' | 'I',
    includeCount: boolean = false,
  ) {
    if (page < 1) {
      throw new BadRequestException('Page must be greater than or equal to 1');
    }

    if (pageSize < 1) {
      throw new BadRequestException(
        'Page size must be greater than or equal to 1',
      );
    }

    const connection =
      await this.tenantConnectionService.getConnection(credentialsId);

    try {
      const whereClauses: string[] = [];
      const filterParams: (string | number)[] = [];

      if (situation) {
        whereClauses.push('CEN_SITUACAO = ?');
        filterParams.push(situation);
      }

      if (search) {
        if (search.length < 3) {
          throw new BadRequestException(
            'Pesquisa precisa ter pelo menos 3 caracteres.',
          );
        }
        whereClauses.push('UPPER(CEN_DESCRICAO) LIKE UPPER(?)');
        filterParams.push(`%${search}%`);
      }

      const whereSql =
        whereClauses.length > 0 ? ` WHERE ${whereClauses.join(' AND ')}` : '';

      const query = `SELECT FIRST ? SKIP ?
                        CEN_CODIGO,
                        CEN_DESCRICAO,
                        GRC_CODIGO,
                        CEN_DESPESA,
                        CAST(CEN_VALORPREVISAO AS NUMERIC(15,2)) AS CEN_VALORPREVISAO,
                        CEN_SITUACAO,
                        BAN_CONTA,
                        CEN_RATEIO,
                        CEN_DESTINOFINANCEIRO,
                        CEN_PARTICIPADRE,
                        CEN_TIPODESPESA
                      FROM CENTROS${whereSql}
                      ORDER BY CEN_CODIGO`;

      const params = [pageSize, (page - 1) * pageSize, ...filterParams];

      const startTime = Date.now();
      const rows = await new Promise<any[]>((resolve, reject) => {
        connection.query(query, params, (err: any, res: any) => {
          if (err) return reject(err);
          resolve(res || []);
        });
      });

      let total: number | undefined = undefined;
      if (includeCount) {
        const countQuery = `SELECT COUNT(*) AS TOTAL FROM CENTROS${whereSql}`;
        const countRes = await new Promise<any[]>((resolve, reject) => {
          connection.query(countQuery, filterParams, (err: any, res: any) => {
            if (err) return reject(err);
            resolve(res || []);
          });
        });
        total = Number(
          countRes?.[0]?.TOTAL ?? countRes?.[0]?.total ?? countRes?.[0]?.COUNT ?? 0,
        );
      }

      const endTime = Date.now();
      this.logger.log(
        `Busca de centros de custo executada. Tenant: ${credentialsId}, Itens: ${rows.length}, Tempo SQL: ${endTime - startTime}ms`,
      );

      return new PaginatedResponse(rows, total, page, pageSize);
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }
}
