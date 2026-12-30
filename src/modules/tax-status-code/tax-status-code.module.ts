import { Module } from '@nestjs/common';
import { TenantConnectionModule } from 'src/infra/database/tenant-connection.module';
import { TaxStatusCodeController } from './tax-status-code.controller';
import { TaxStatusCodeService } from './tax-status-code.service';

@Module({
  imports: [TenantConnectionModule],
  controllers: [TaxStatusCodeController],
  providers: [TaxStatusCodeService],
})
export class TaxStatusCodeModule {}
