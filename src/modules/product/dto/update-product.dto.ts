import { ApiPropertyOptional } from '@nestjs/swagger';
import { ZodDto } from 'src/common/validation/zod-dto';
import { BaseProductSchema } from './create-product.dto';

export const UpdateProductSchema = BaseProductSchema.omit({
  PRO_CODIGO: true,
})
  .partial()
  .strict();

export class UpdateProductDto extends ZodDto(UpdateProductSchema) {
  @ApiPropertyOptional({ example: 'DISJUNTOR MONOPOLAR 50A' })
  PRO_DESCRICAO?: string;

  @ApiPropertyOptional({ example: 'DISJUNTOR MONOPOLAR 50A' })
  PRO_DESCFISCAL?: string;

  @ApiPropertyOptional({ example: 14 })
  GRU_CODIGO?: number;

  @ApiPropertyOptional({ example: 1 })
  MAR_CODIGO?: number;

  @ApiPropertyOptional({ example: 0 })
  CRE_CODIGO?: number;

  @ApiPropertyOptional({
    enum: ['A', 'I'],
    example: 'I',
    description: 'Situação do produto: A = Ativo, I = Inativo (use I para inativar)',
  })
  PRO_SITUACAO?: 'A' | 'I';

  @ApiPropertyOptional({ example: 'UN' })
  PRO_UNIDADE?: string;

  @ApiPropertyOptional({ example: '7891234567890', nullable: true })
  PRO_CODIGOBAR?: string | null;

  @ApiPropertyOptional({ example: 12.72, nullable: true })
  PRO_PRCCOMPRA?: number | null;

  @ApiPropertyOptional({ example: 16.4889, nullable: true })
  PRO_PRCCUSTO?: number | null;
}
