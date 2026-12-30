import { Test, TestingModule } from '@nestjs/testing';
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { AccountPayableService } from './account-payable.service';
import { TenantConnectionService } from 'src/infra/database/tenant-connection.service';

describe('AccountPayableService', () => {
  let service: AccountPayableService;
  let mockTenantConnection: any;

  const mockTransaction = {
    query: jest.fn(),
    commit: jest.fn((cb: Function) => cb(null)),
    rollback: jest.fn((cb: Function) => cb(null)),
  };

  const mockConnection = {
    query: jest.fn(),
    startTransaction: jest.fn((cb: Function) => cb(null, mockTransaction)),
  };

  beforeAll(async () => {
    mockTenantConnection = {
      getConnection: jest.fn().mockResolvedValue(mockConnection),
      releaseConnection: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AccountPayableService,
        { provide: TenantConnectionService, useValue: mockTenantConnection },
      ],
    }).compile();

    service = module.get<AccountPayableService>(AccountPayableService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('get', () => {
    it('should return paginated account payables', async () => {
      const mockResult = [{ PAG_NUMERO: 1 }];
      mockConnection.query.mockImplementation((query, params, cb) =>
        cb(null, mockResult),
      );

      const result = await service.get('cred-1', 1, 10);
      expect(result).toEqual(mockResult);
      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('LEFT JOIN centros CC ON CP.CEN_CODIGO = CC.CEN_CODIGO'),
        expect.arrayContaining([10, 0]),
        expect.any(Function),
      );
    });

    it('should filter by costCenterId and payment date range', async () => {
      mockConnection.query.mockImplementation((_q, _p, cb) => cb(null, []));

      await service.get(
        'cred-1',
        1,
        10,
        1,
        undefined,
        undefined,
        undefined,
        undefined,
        12,
        '2026-01-01',
        '2026-01-31',
      );

      expect(mockConnection.query).toHaveBeenCalledWith(
        expect.stringContaining('CP.CEN_CODIGO = ?'),
        [10, 0, 1, 12, '2026-01-01', '2026-01-31'],
        expect.any(Function),
      );
    });

    it('should throw BadRequestException when only paymentStartDate is provided', async () => {
      await expect(
        service.get(
          'cred-1',
          1,
          10,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          '2026-01-01',
          undefined,
        ),
      ).rejects.toThrow(
        'Informe paymentStartDate e paymentEndDate juntos para filtrar por data de pagamento.',
      );
    });

    it('should throw error when situation is invalid', async () => {
      await expect(
        service.get('cred-1', 1, 10, undefined, undefined, 'X'),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw error when only startDate is provided', async () => {
      await expect(
        service.get(
          'cred-1',
          1,
          10,
          undefined,
          undefined,
          undefined,
          '2024-01-01',
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('getById', () => {
    it('should return a specific account payable', async () => {
      const mockResult = [{ PAG_NUMERO: 1 }];
      mockConnection.query.mockImplementation((query, params, cb) =>
        cb(null, mockResult),
      );

      const result = await service.getById('cred-1', 1);
      expect(result).toEqual(mockResult[0]);
    });

    it('should throw NotFoundException if account payable is not found', async () => {
      mockConnection.query.mockImplementation((query, params, cb) =>
        cb(null, []),
      );

      await expect(service.getById('cred-1', 999)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('create', () => {
    it('should create account payable with GEN_NUMEROPAG and calculate PAG_TOTAL when omitted', async () => {
      mockTransaction.query.mockImplementation(
        (sql: string, params: any[], cb: Function) => {
          if (sql.includes('GEN_ID(GEN_NUMEROPAG, 1)')) {
            return cb(null, [{ ID: 901 }]);
          }
          if (sql.startsWith('INSERT INTO CONTASPAGAR')) {
            expect(params).toContain(115); // 100 + 20 - 5
            return cb(null, []);
          }
          return cb(null, [{ PAG_NUMERO: 901, PAG_VALOR: 100, PAG_TOTAL: 115 }]);
        },
      );

      const result = await service.create('cred-1', 1, 'M2M', 10, {
        CRE_CODIGO: 200,
        PAG_VALOR: 100,
        PAG_VALORACRESCIMO: 20,
        PAG_VRDESCACRESC: 5,
        PAG_DATAVENC: '2026-12-31',
        FPG_CODIGO: 5,
        PAG_SITUACAO: 'A',
        PAG_TIPODOC: 'F',
      });

      expect(result.PAG_NUMERO).toBe(901);
      expect(result.PAG_TOTAL).toBe(115);
      expect(mockTransaction.commit).toHaveBeenCalled();
    });

    it('should throw ForbiddenException when H2M operator specifies another store', async () => {
      await expect(
        service.create('cred-1', 1, 'H2M', 10, {
          CRE_CODIGO: 200,
          PAG_VALOR: 100,
          PAG_DATAVENC: '2026-12-31',
          LOJ_CODIGO: 3,
          FPG_CODIGO: 5,
          PAG_SITUACAO: 'A',
          PAG_TIPODOC: 'F',
        }),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('update', () => {
    it('should block updates on liquidated titles (PAG_SITUACAO = L)', async () => {
      mockTransaction.query.mockImplementationOnce(
        (_sql: string, _params: any[], cb: Function) =>
          cb(null, [{ PAG_NUMERO: 901, LOJ_CODIGO: 1, PAG_SITUACAO: 'L' }]),
      );

      await expect(
        service.update('cred-1', 1, 'M2M', 10, 901, { PAG_VALOR: 200 }),
      ).rejects.toThrow(ConflictException);
    });

    it('should throw NotFoundException when title does not exist', async () => {
      mockTransaction.query.mockImplementationOnce(
        (_sql: string, _params: any[], cb: Function) => cb(null, []),
      );

      await expect(
        service.update('cred-1', 1, 'M2M', 10, 999, { PAG_VALOR: 200 }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should update open title successfully', async () => {
      mockTransaction.query.mockImplementation(
        (sql: string, _params: any[], cb: Function) => {
          if (sql.includes('SELECT FIRST 1 PAG_NUMERO, LOJ_CODIGO')) {
            return cb(null, [{ PAG_NUMERO: 901, LOJ_CODIGO: 1, PAG_SITUACAO: 'A' }]);
          }
          if (sql.startsWith('UPDATE CONTASPAGAR')) {
            return cb(null, []);
          }
          return cb(null, [{ PAG_NUMERO: 901, PAG_VALOR: 250 }]);
        },
      );

      const result = await service.update('cred-1', 1, 'M2M', 10, 901, {
        PAG_VALOR: 250,
      });

      expect(result.PAG_VALOR).toBe(250);
      expect(mockTransaction.commit).toHaveBeenCalled();
    });
  });
});
