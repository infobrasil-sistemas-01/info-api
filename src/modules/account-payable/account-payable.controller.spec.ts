import { Test, TestingModule } from '@nestjs/testing';
import { AccountPayableController } from './account-payable.controller';
import { AccountPayableService } from './account-payable.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/infra/rbac/permissions.guard';

describe('AccountPayableController', () => {
  let controller: AccountPayableController;
  let service: jest.Mocked<AccountPayableService>;

  const mockService = {
    get: jest.fn(),
    getById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
  };

  const mockReq = {
    authContext: {
      credentialsId: 'cred-1',
    },
  } as any;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AccountPayableController],
      providers: [{ provide: AccountPayableService, useValue: mockService }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(PermissionsGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<AccountPayableController>(AccountPayableController);
    service = module.get(AccountPayableService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAccountPayable', () => {
    it('should call service.get with all parameters', async () => {
      mockService.get.mockResolvedValue([{ PAG_NUMERO: 1 }]);

      const query = {
        page: 2,
        pageSize: 20,
        storeId: 1,
        supplierId: 5,
        costCenterId: 10,
        situation: 'A' as any,
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        paymentStartDate: '2024-02-01',
        paymentEndDate: '2024-02-28',
      };

      const result = await controller.getAccountPayable(mockReq, query);

      expect(service.get).toHaveBeenCalledWith(
        'cred-1',
        2,
        20,
        1,
        5,
        'A',
        '2024-01-01',
        '2024-12-31',
        10,
        '2024-02-01',
        '2024-02-28',
      );
      expect(result).toEqual([{ PAG_NUMERO: 1 }]);
    });
  });

  describe('getAccountPayableById', () => {
    it('should call service.getById with id parameter', async () => {
      mockService.getById.mockResolvedValue({ PAG_NUMERO: 1, PAG_VALOR: 100 });

      const result = await controller.getAccountPayableById(mockReq, 1);

      expect(service.getById).toHaveBeenCalledWith('cred-1', 1);
      expect(result).toEqual({ PAG_NUMERO: 1, PAG_VALOR: 100 });
    });
  });

  describe('createAccountPayable', () => {
    it('should delegate creation to service.create', async () => {
      const dto = { CRE_CODIGO: 200, PAG_VALOR: 100, PAG_DATAVENC: '2026-12-31' } as any;
      mockService.create.mockResolvedValue({ PAG_NUMERO: 20, ...dto });

      const result = await controller.createAccountPayable(mockReq, dto);

      expect(service.create).toHaveBeenCalledWith('cred-1', undefined, undefined, undefined, dto);
      expect(result.PAG_NUMERO).toBe(20);
    });
  });

  describe('updateAccountPayable', () => {
    it('should delegate update to service.update', async () => {
      const dto = { PAG_VALOR: 250 } as any;
      mockService.update.mockResolvedValue({ PAG_NUMERO: 20, PAG_VALOR: 250 });

      const result = await controller.updateAccountPayable(mockReq, 20, dto);

      expect(service.update).toHaveBeenCalledWith('cred-1', undefined, undefined, undefined, 20, dto);
      expect(result.PAG_VALOR).toBe(250);
    });
  });
});
