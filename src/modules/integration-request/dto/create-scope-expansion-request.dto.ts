import { ApiProperty } from '@nestjs/swagger';
import { ZodDto } from 'src/common/validation/zod-dto';
import { z } from 'zod';

export const CreateScopeExpansionRequestSchema = z.object({
  modules: z.array(z.string().min(1)).min(1, 'Selecione ao menos um módulo'),
  scopes: z
    .array(
      z.object({
        resource: z.string().trim().min(1).max(100),
        actions: z
          .array(z.enum(['read', 'create', 'update', 'delete']))
          .min(1, 'Selecione ao menos uma ação para cada módulo'),
      }),
    )
    .min(1, 'Selecione ao menos um escopo'),
  objective: z
    .string()
    .trim()
    .min(5, 'Informe uma justificativa com pelo menos 5 caracteres')
    .max(2000, 'Justificativa não pode ultrapassar 2.000 caracteres'),
});

export class CreateScopeExpansionRequestDto extends ZodDto(
  CreateScopeExpansionRequestSchema,
) {
  @ApiProperty({ example: ['Produtos', 'Propostas'] })
  modules!: string[];

  @ApiProperty({
    example: [
      { resource: 'Produtos', actions: ['create', 'update'] },
      { resource: 'Propostas', actions: ['read'] },
    ],
  })
  scopes!: {
    resource: string;
    actions: ('read' | 'create' | 'update' | 'delete')[];
  }[];

  @ApiProperty({
    example: 'Precisamos cadastrar produtos e emitir propostas pelo integrador.',
  })
  objective!: string;
}
