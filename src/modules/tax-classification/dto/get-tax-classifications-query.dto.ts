import { ApiPropertyOptional } from '@nestjs/swagger';
import { ZodDto } from 'src/common/validation/zod-dto';
import { z } from 'zod';

export const GetTaxClassificationsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(2000).default(500),
  cicCodigo: z.coerce.number().int().optional(),
  search: z.string().trim().min(1).max(200).optional(),
});

export class GetTaxClassificationsQueryDto extends ZodDto(
  GetTaxClassificationsQuerySchema,
) {
  @ApiPropertyOptional({
    description: 'Página a ser retornada',
    default: 1,
    example: 1,
  })
  page: number;

  @ApiPropertyOptional({
    description: 'Quantidade de registros por página (padrão: 500)',
    default: 500,
    example: 500,
  })
  pageSize: number;

  @ApiPropertyOptional({
    description: 'Filtrar pelo código CIC_CODIGO',
    example: 1,
  })
  cicCodigo?: number;

  @ApiPropertyOptional({
    description: 'Busca textual por descrição (CCT_DESCRICAO)',
    example: 'ISENCAO',
  })
  search?: string;
}
