import { Module } from '@nestjs/common';
import { TaxClassificationController } from './tax-classification.controller';
import { TaxClassificationService } from './tax-classification.service';

@Module({
  controllers: [TaxClassificationController],
  providers: [TaxClassificationService],
})
export class TaxClassificationModule {}
