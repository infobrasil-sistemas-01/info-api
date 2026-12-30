import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { CostCenterService } from './cost-center.service';
import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';

describe('CostCenterService', () => {
  let service: CostCenterService;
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
        CostCenterService,
        { provide: TenantConnectionService, useValue: mockTenantConnection },
      ],
    }).compile();

    service = module.get<CostCenterService>(CostCenterService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should query CENTROS with default pagination', async () => {
    const mockRows = [
      {
        CEN_CODIGO: 1,
        CEN_DESCRICAO: 'IMPOSTOS E TAXAS',
        GRC_CODIGO: 1,
        CEN_SITUACAO: 'A',
      },
    ];
    mockConnection.query.mockImplementation((_sql, _params, cb) =>
      cb(null, mockRows),
    );

    const result = await service.get('cred-1');

    expect(mockConnection.query).toHaveBeenCalledWith(
      expect.stringContaining('FROM CENTROS'),
      [100, 0],
      expect.any(Function),
    );
    expect(result.data).toEqual(mockRows);
    expect(mockTenantConnection.releaseConnection).toHaveBeenCalledWith(
      mockConnection,
    );
  });

  it('should apply situation, search and includeCount when provided', async () => {
    mockConnection.query.mockImplementation((sql: string, _params, cb) => {
      if (sql.includes('COUNT(*)')) {
        return cb(null, [{ TOTAL: 4 }]);
      }
      return cb(null, [{ CEN_CODIGO: 10 }]);
    });

    const result = await service.get('cred-1', 1, 50, 'imp', 'A', true);

    expect(result.total).toBe(4);
    expect(mockConnection.query).toHaveBeenCalledWith(
      expect.stringContaining('CEN_SITUACAO = ? AND UPPER(CEN_DESCRICAO) LIKE UPPER(?)'),
      [50, 0, 'A', '%imp%'],
      expect.any(Function),
    );
  });

  it('should throw BadRequestException when search has fewer than 3 chars', async () => {
    await expect(service.get('cred-1', 1, 100, 'ab')).rejects.toThrow(
      BadRequestException,
    );
  });
});
