import { ApiPropertyOptional } from '@nestjs/swagger';
import { ZodDto } from 'src/common/validation/zod-dto';
import { BaseAccountPayableSchema } from './create-account-payable.dto';

export const UpdateAccountPayableSchema =
  BaseAccountPayableSchema.partial().strict();

export class UpdateAccountPayableDto extends ZodDto(
  UpdateAccountPayableSchema,
) {
  @ApiPropertyOptional({ example: '2027-01-15' })
  PAG_DATAVENC?: string;

  @ApiPropertyOptional({ example: 400.0 })
  PAG_VALOR?: number;

  @ApiPropertyOptional({ example: 400.0 })
  PAG_TOTAL?: number;

  @ApiPropertyOptional({
    enum: ['A', 'L', 'C'],
    description: 'Situação (A=Aberto, L=Liquidado, C=Cancelado). Títulos já liquidados (L) não podem ser alterados.',
  })
  PAG_SITUACAO?: 'A' | 'L' | 'C';

  @ApiPropertyOptional({ example: '2026-12-28', nullable: true })
  PAG_DATAPAG?: string | null;

  @ApiPropertyOptional({ example: 'Histórico atualizado', nullable: true })
  PAG_HISTORICO?: string | null;

  @ApiPropertyOptional({ example: 'Observação atualizada', nullable: true })
  PAG_OBS?: string | null;
}
