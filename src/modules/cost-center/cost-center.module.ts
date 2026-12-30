import { Module } from '@nestjs/common';
import { TenantConnectionModule } from 'src/infra/database/tenant-connection.module';
import { CostCenterController } from './cost-center.controller';
import { CostCenterService } from './cost-center.service';

@Module({
  imports: [TenantConnectionModule],
  controllers: [CostCenterController],
  providers: [CostCenterService],
})
export class CostCenterModule {}
