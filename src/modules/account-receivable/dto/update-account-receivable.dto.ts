import { ApiPropertyOptional } from '@nestjs/swagger';
import { ZodDto } from 'src/common/validation/zod-dto';
import { BaseAccountReceivableSchema } from './create-account-receivable.dto';

export const UpdateAccountReceivableSchema =
  BaseAccountReceivableSchema.partial().strict();

export class UpdateAccountReceivableDto extends ZodDto(
  UpdateAccountReceivableSchema,
) {
  @ApiPropertyOptional({ example: 'NF-1020/1' })
  REC_DOC?: string;

  @ApiPropertyOptional({ example: '2027-01-15' })
  REC_DATAVENC?: string;

  @ApiPropertyOptional({ example: 175.0 })
  REC_VALOR?: number;

  @ApiPropertyOptional({
    enum: ['A', 'L', 'C'],
    description: 'Situação (A=Aberto, L=Liquidado, C=Cancelado). Títulos já liquidados (L) não podem ser alterados.',
  })
  REC_SITUACAO?: 'A' | 'L' | 'C';

  @ApiPropertyOptional({ example: '2026-12-28', nullable: true })
  REC_DATAPAG?: string | null;

  @ApiPropertyOptional({ example: 175.0, nullable: true })
  REC_VALORPAGO?: number | null;

  @ApiPropertyOptional({ example: 'Observação atualizada', nullable: true })
  REC_OBSERVACOES?: string | null;
}
