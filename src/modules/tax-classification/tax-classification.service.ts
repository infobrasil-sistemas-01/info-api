import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { PaginatedResponse } from 'src/common/pagination/paginated-response';
import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';

@Injectable()
export class TaxClassificationService {
  private readonly logger = new Logger(TaxClassificationService.name);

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
        whereClauses.push('UPPER(CCT_DESCRICAO) LIKE UPPER(?)');
        filterParams.push(`%${search}%`);
      }

      const whereSql =
        whereClauses.length > 0 ? ` WHERE ${whereClauses.join(' AND ')}` : '';

      const query = `SELECT FIRST ? SKIP ?
                        CCT_CODIGO,
                        CIC_CODIGO,
                        CCT_DESCRICAO,
                        CAST(CCT_REDUCAO AS NUMERIC(15,2)) AS CCT_REDUCAO,
                        CAST(CCT_PERCREDIBS AS NUMERIC(15,2)) AS CCT_PERCREDIBS,
                        CAST(CCT_PERCREDCBS AS NUMERIC(15,2)) AS CCT_PERCREDCBS
                      FROM CODIGOSCLASSIFTRIBUTARIA_IBSCBS${whereSql}
                      ORDER BY CCT_CODIGO`;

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
        const countQuery = `SELECT COUNT(*) AS TOTAL FROM CODIGOSCLASSIFTRIBUTARIA_IBSCBS${whereSql}`;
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
        `Busca de classificação tributária IBS/CBS executada. Tenant: ${credentialsId}, Itens: ${rows.length}, Tempo SQL: ${endTime - startTime}ms`,
      );

      return new PaginatedResponse(rows, total, page, pageSize);
    } finally {
      this.tenantConnectionService.releaseConnection(connection);
    }
  }
}
