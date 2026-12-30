import { Test, TestingModule } from '@nestjs/testing';
import { Reflector } from '@nestjs/core';
import { TaxStatusCodeController } from './tax-status-code.controller';
import { TaxStatusCodeService } from './tax-status-code.service';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/infra/rbac/permissions.guard';
import { SKIP_PLAN_LIMIT_KEY } from 'src/modules/plan/decorators/skip-plan-limit.decorator';

describe('TaxStatusCodeController', () => {
  let controller: TaxStatusCodeController;
  let service: jest.Mocked<TaxStatusCodeService>;

  const mockService = {
    get: jest.fn(),
  };

  const mockReq = {
    authContext: {
      userId: 'user-1',
      credentialsId: 'cred-1',
      storeId: 1,
    },
  } as any;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TaxStatusCodeController],
      providers: [{ provide: TaxStatusCodeService, useValue: mockService }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(PermissionsGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<TaxStatusCodeController>(TaxStatusCodeController);
    service = module.get(TaxStatusCodeService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be decorated with @SkipPlanLimit()', () => {
    const reflector = new Reflector();
    const skip = reflector.get<boolean>(
      SKIP_PLAN_LIMIT_KEY,
      TaxStatusCodeController.prototype.get,
    );
    expect(skip).toBe(true);
  });

  it('should delegate get to taxStatusCodeService.get', async () => {
    mockService.get.mockResolvedValue({ data: [] } as any);

    await controller.get(mockReq, { page: 1, pageSize: 500 }, true);

    expect(service.get).toHaveBeenCalledWith(
      'cred-1',
      1,
      500,
      undefined,
      undefined,
      true,
    );
  });
});
