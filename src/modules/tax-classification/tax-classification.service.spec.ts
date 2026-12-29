import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { TaxClassificationService } from './tax-classification.service';
import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';

describe('TaxClassificationService', () => {
  let service: TaxClassificationService;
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
        TaxClassificationService,
        { provide: TenantConnectionService, useValue: mockTenantConnection },
      ],
    }).compile();

    service = module.get<TaxClassificationService>(TaxClassificationService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should query CODIGOSCLASSIFTRIBUTARIA_IBSCBS with default pageSize 500', async () => {
    const mockRows = [
      {
        CCT_CODIGO: 1,
        CIC_CODIGO: 10,
        CCT_DESCRICAO: 'Tributação integral',
        CCT_REDUCAO: 0,
        CCT_PERCREDIBS: 0,
        CCT_PERCREDCBS: 0,
      },
    ];
    mockConnection.query.mockImplementation((_sql, _params, cb) =>
      cb(null, mockRows),
    );

    const result = await service.get('cred-1');

    expect(mockConnection.query).toHaveBeenCalledWith(
      expect.stringContaining('FROM CODIGOSCLASSIFTRIBUTARIA_IBSCBS'),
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
        return cb(null, [{ TOTAL: 12 }]);
      }
      return cb(null, [{ CCT_CODIGO: 2 }]);
    });

    const result = await service.get('cred-1', 1, 500, 3, 'redu', true);

    expect(result.total).toBe(12);
    expect(mockConnection.query).toHaveBeenCalledWith(
      expect.stringContaining('CIC_CODIGO = ? AND UPPER(CCT_DESCRICAO) LIKE UPPER(?)'),
      [500, 0, 3, '%redu%'],
      expect.any(Function),
    );
  });

  it('should throw BadRequestException when page < 1', async () => {
    await expect(service.get('cred-1', 0, 500)).rejects.toThrow(
      BadRequestException,
    );
  });
});
