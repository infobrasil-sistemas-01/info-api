import { Test, TestingModule } from '@nestjs/testing';
import { CostCenterController } from './cost-center.controller';
import { CostCenterService } from './cost-center.service';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/infra/rbac/permissions.guard';

describe('CostCenterController', () => {
  let controller: CostCenterController;
  let service: jest.Mocked<CostCenterService>;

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
      controllers: [CostCenterController],
      providers: [{ provide: CostCenterService, useValue: mockService }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(PermissionsGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<CostCenterController>(CostCenterController);
    service = module.get(CostCenterService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should delegate get to costCenterService.get', async () => {
    mockService.get.mockResolvedValue({ data: [] } as any);

    await controller.get(
      mockReq,
      { page: 1, pageSize: 100, search: 'IMPOSTOS', situation: 'A' },
      true,
    );

    expect(service.get).toHaveBeenCalledWith(
      'cred-1',
      1,
      100,
      'IMPOSTOS',
      'A',
      true,
    );
  });
});
