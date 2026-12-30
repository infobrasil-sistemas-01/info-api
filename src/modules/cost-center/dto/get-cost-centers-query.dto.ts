import { ApiPropertyOptional } from '@nestjs/swagger';
import { ZodDto } from 'src/common/validation/zod-dto';
import { z } from 'zod';

export const GetCostCentersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(500).default(100),
  search: z
    .string()
    .trim()
    .min(3, 'Pesquisa precisa ter pelo menos 3 caracteres.')
    .max(100)
    .optional(),
  situation: z.enum(['A', 'I']).optional(),
});

export class GetCostCentersQueryDto extends ZodDto(GetCostCentersQuerySchema) {
  @ApiPropertyOptional({
    description: 'Página a ser retornada',
    default: 1,
    example: 1,
  })
  page: number;

  @ApiPropertyOptional({
    description: 'Quantidade de registros por página',
    default: 100,
    example: 100,
  })
  pageSize: number;

  @ApiPropertyOptional({
    description: 'Busca textual pela descrição (CEN_DESCRICAO, mín. 3 caracteres)',
    example: 'IMPOSTOS',
  })
  search?: string;

  @ApiPropertyOptional({
    description: 'Filtrar pela situação (A = Ativo, I = Inativo)',
    enum: ['A', 'I'],
    example: 'A',
  })
  situation?: 'A' | 'I';
}
