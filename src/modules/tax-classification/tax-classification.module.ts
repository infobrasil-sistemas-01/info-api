import { Module } from '@nestjs/common';
import { TenantConnectionModule } from 'src/infra/database/tenant-connection.module';
import { TaxClassificationController } from './tax-classification.controller';
import { TaxClassificationService } from './tax-classification.service';

@Module({
  imports: [TenantConnectionModule],
  controllers: [TaxClassificationController],
  providers: [TaxClassificationService],
})
export class TaxClassificationModule {}
