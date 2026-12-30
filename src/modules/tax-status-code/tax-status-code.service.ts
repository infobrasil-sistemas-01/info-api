import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { PaginatedResponse } from 'src/common/pagination/paginated-response';
import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';

@Injectable()
export class TaxStatusCodeService {
  private readonly logger = new Logger(TaxStatusCodeService.name);

  constructor(
    private readonly tenantConnectionService: TenantConnectionService,
  ) {}

  async get(
    credentialsId: string,
    page: number = 1,
    pageSize: number = 500,
    cicCodigo?: number,
    search?: string,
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
      const filterParams: (number | string)[] = [];

      if (cicCodigo !== undefined) {
        whereClauses.push('CIC_CODIGO = ?');
        filterParams.push(cicCodigo);
      }

      if (search) {
        whereClauses.push('UPPER(CIC_DESCRICAO) LIKE UPPER(?)');
        filterParams.push(`%${search}%`);
      }

      const whereSql =
        whereClauses.length > 0 ? ` WHERE ${whereClauses.join(' AND ')}` : '';

      const query = `SELECT FIRST ? SKIP ?
                        CIC_CODIGO,
                        CIC_DESCRICAO
                      FROM CST_IBSCBS${whereSql}
                      ORDER BY CIC_CODIGO`;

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
        const countQuery = `SELECT COUNT(*) AS TOTAL FROM CST_IBSCBS${whereSql}`;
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
        `Busca de CST IBS/CBS executada. Tenant: ${credentialsId}, Itens: ${rows.length}, Tempo SQL: ${endTime - startTime}ms`,
      );

      return new PaginatedResponse(rows, total, page, pageSize);
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }
}
