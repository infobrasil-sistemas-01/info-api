import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { TaxStatusCodeService } from './tax-status-code.service';
import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';

describe('TaxStatusCodeService', () => {
  let service: TaxStatusCodeService;
  let mockTenantConnection: any;

  const mockConnection = {
    query: jest.fn(),
  };

  beforeAll(async () => {
    mockTenantConnection = {
      getConnection: jest.fn().mockResolvedValue(mockConnection),
      releaseConnection: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaxStatusCodeService,
        { provide: TenantConnectionService, useValue: mockTenantConnection },
      ],
    }).compile();

    service = module.get<TaxStatusCodeService>(TaxStatusCodeService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should query CST_IBSCBS with default pageSize 500', async () => {
    const mockRows = [{ CIC_CODIGO: 1, CIC_DESCRICAO: 'Tributação integral' }];
    mockConnection.query.mockImplementation((_sql, _params, cb) =>
      cb(null, mockRows),
    );

    const result = await service.get('cred-1');

    expect(mockConnection.query).toHaveBeenCalledWith(
      expect.stringContaining('FROM CST_IBSCBS'),
      [500, 0],
      expect.any(Function),
    );
    expect(result.data).toEqual(mockRows);
    expect(result.pageSize).toBe(500);
    expect(mockTenantConnection.releaseConnection).toHaveBeenCalledWith(
      mockConnection,
    );
  });

  it('should apply cicCodigo, search and includeCount when provided', async () => {
    mockConnection.query.mockImplementation((sql: string, _params, cb) => {
      if (sql.includes('COUNT(*)')) {
        return cb(null, [{ TOTAL: 6 }]);
      }
      return cb(null, [{ CIC_CODIGO: 2 }]);
    });

    const result = await service.get('cred-1', 1, 500, 2, 'isen', true);

    expect(result.total).toBe(6);
    expect(mockConnection.query).toHaveBeenCalledWith(
      expect.stringContaining('CIC_CODIGO = ? AND UPPER(CIC_DESCRICAO) LIKE UPPER(?)'),
      [500, 0, 2, '%isen%'],
      expect.any(Function),
    );
  });

  it('should throw BadRequestException when page < 1', async () => {
    await expect(service.get('cred-1', 0, 500)).rejects.toThrow(
      BadRequestException,
    );
  });
});
