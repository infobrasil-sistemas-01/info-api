import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ZodDto } from 'src/common/validation/zod-dto';
import { z } from 'zod';

const flagSN = z.enum(['S', 'N']);
const optNonNegNum = z.number().nonnegative().nullable().optional();
const optInt = z.number().int().nullable().optional();

export const BaseProductSchema = z.object({
  PRO_CODIGO: z
    .string()
    .trim()
    .min(1, 'PRO_CODIGO não pode ser vazio')
    .max(14, 'PRO_CODIGO deve ter no máximo 14 caracteres')
    .optional(),
  PRO_DESCRICAO: z
    .string()
    .trim()
    .min(1, 'PRO_DESCRICAO é obrigatório')
    .max(300, 'PRO_DESCRICAO deve ter no máximo 300 caracteres'),
  PRO_DESCFISCAL: z
    .string()
    .trim()
    .min(1, 'PRO_DESCFISCAL não pode ser vazio')
    .max(300, 'PRO_DESCFISCAL deve ter no máximo 300 caracteres')
    .optional(),
  GRU_CODIGO: z.number().int('GRU_CODIGO deve ser um número inteiro'),
  MAR_CODIGO: z.number().int('MAR_CODIGO deve ser um número inteiro').optional(),
  CRE_CODIGO: z.number().int('CRE_CODIGO deve ser um número inteiro').optional(),

  // Identificação, classificação, dimensões e flags cadastrais
  PRO_UNIDADE: z.string().trim().max(3).optional(),
  PRO_CODIGOBAR: z.string().trim().max(30).nullable().optional(),
  PRO_EAN: z.string().trim().max(14).nullable().optional(),
  PRO_REF: z.string().trim().max(30).nullable().optional(),
  PRO_EPS: z.string().trim().max(60).nullable().optional(),
  PRO_TAM: z.string().trim().max(20).nullable().optional(),
  PRO_COR: z.string().trim().max(100).nullable().optional(),
  COR_CODIGO: optInt,
  PRO_EMBALAGEM: optNonNegNum,
  PRO_VOLUMES: z.number().int().nonnegative().nullable().optional(),
  PRO_GRADE: flagSN.optional(),
  PRO_SITUACAO: z.enum(['A', 'I']).optional(),
  PRO_TIPO: z.string().trim().max(1).optional(),
  PRO_TIPOITEM: z.string().trim().max(2).optional(),
  END_CODIGO: optInt,
  GEN_CODIGO: optInt,
  PRO_NCM: z.string().trim().max(12).nullable().optional(),
  PRO_TABELA: flagSN.optional(),
  PAT_CODIGO: optInt,
  PRO_CONCENTRACAO: z.string().trim().max(60).nullable().optional(),
  PRO_APLICACAO: z.string().trim().max(200).nullable().optional(),
  PRO_OBS: z.string().trim().max(200).nullable().optional(),
  PRO_ESPECIFICACAO: z.string().trim().max(3000).nullable().optional(),
  PRO_INFADICIONAIS: z.string().trim().max(300).nullable().optional(),
  PRO_PESO: z.number().nonnegative().optional(),
  PRO_PESOLIQUIDO: optNonNegNum,
  PRO_ALTURA: optNonNegNum,
  PRO_LARGURA: optNonNegNum,
  PRO_COMPRIMENTO: optNonNegNum,
  PRO_CUBAGEM: optNonNegNum,
  PRO_FRACIONADO: flagSN.optional(),
  PRO_KIT: flagSN.optional(),
  PRO_BALANCA: flagSN.optional(),
  PRO_MONTAGEM: flagSN.optional(),
  PRO_ECOMMERCE: flagSN.optional(),
  PRO_ATIVOCOMPRAR: flagSN.optional(),
  PRO_GARANTIAESTENDIDA: flagSN.optional(),
  PRO_PRAZOGARANTIA: z.number().int().nonnegative().nullable().optional(),
  PRO_IAT: z.string().trim().max(1).optional(),
  PRO_IPPT: z.string().trim().max(1).optional(),
  PRO_ROTATIVIDADE: z.string().trim().max(1).optional(),
  PRO_SEGMENTO: z.string().trim().max(1).optional(),
  FAB_CODIGO: z.string().trim().max(30).nullable().optional(),
  PRO_LINK: z.string().trim().max(200).nullable().optional(),

  // Composições de Preços e Custos (PRODUTOS)
  PRO_PRCCOMPRA: optNonNegNum,
  PRO_PRCCOMPRAANT: optNonNegNum,
  PRO_PRCCOMPRABRUTO: optNonNegNum,
  PRO_PRCCOMPRAFISCAL: optNonNegNum,
  PRO_PRCCOMPRALIQUIDO: optNonNegNum,
  PRO_PRCTRANSFERENCIA: optNonNegNum,
  PRO_CUSTOFISCAL: optNonNegNum,
  PRO_PRCCUSTO: optNonNegNum,
  PRO_PRCVENDALUCROZERO: optNonNegNum,
  PRO_ICMS: optNonNegNum,
  PRO_IPI: optNonNegNum,
  PRO_REDUCAOICMS: optNonNegNum,
  PRO_ICMSST: optNonNegNum,
  PRO_MAVISTA: optNonNegNum,
  PRO_MAPRAZO: optNonNegNum,
  PRO_MARKUPMULTIPLICADOR: optNonNegNum,
  PRO_MARKUPMULTIPLICADOR2: optNonNegNum,
});

export const CreateProductSchema = BaseProductSchema.extend({
  MAR_CODIGO: z.number().int().default(1),
  CRE_CODIGO: z.number().int().default(0),
  PRO_UNIDADE: z.string().trim().max(3).default('UN'),
  PRO_SITUACAO: z.enum(['A', 'I']).default('A'),
  PRO_TIPO: z.string().trim().max(1).default('P'),
  PRO_TIPOITEM: z.string().trim().max(2).default('00'),
  GEN_CODIGO: z.number().int().default(94),
  PRO_TABELA: flagSN.default('S'),
  PRO_PESO: z.number().nonnegative().default(0),
}).strict();

export class CreateProductDto extends ZodDto(CreateProductSchema) {
  @ApiPropertyOptional({
    example: '7891234567890',
    description:
      'Código do produto (opcional, até 14 chars). Quando omitido, é gerado automaticamente via GEN_CODIGOPRO.',
  })
  PRO_CODIGO?: string;

  @ApiProperty({
    example: 'DISJUNTOR MONOPOLAR 50A',
    description: 'Descrição do produto (até 300 chars)',
  })
  PRO_DESCRICAO: string;

  @ApiPropertyOptional({
    example: 'DISJUNTOR MONOPOLAR 50A',
    description:
      'Descrição fiscal do produto (até 300 chars). Se omitida, assume PRO_DESCRICAO.',
  })
  PRO_DESCFISCAL?: string;

  @ApiProperty({ example: 14, description: 'Código do grupo' })
  GRU_CODIGO: number;

  @ApiPropertyOptional({
    example: 1,
    default: 1,
    description: 'Código da marca',
  })
  MAR_CODIGO: number;

  @ApiPropertyOptional({
    example: 0,
    default: 0,
    description: 'Código do credor/fornecedor',
  })
  CRE_CODIGO: number;

  @ApiPropertyOptional({
    example: 'UN',
    default: 'UN',
    description: 'Unidade de medida (até 3 chars)',
  })
  PRO_UNIDADE: string;

  @ApiPropertyOptional({ example: '7891234567890', nullable: true })
  PRO_CODIGOBAR?: string | null;

  @ApiPropertyOptional({ example: '7891234567890', nullable: true })
  PRO_EAN?: string | null;

  @ApiPropertyOptional({ example: 'REF-001', nullable: true })
  PRO_REF?: string | null;

  @ApiPropertyOptional({ example: 'EPS-10', nullable: true })
  PRO_EPS?: string | null;

  @ApiPropertyOptional({ example: 'M', nullable: true })
  PRO_TAM?: string | null;

  @ApiPropertyOptional({ example: 'AZUL', nullable: true })
  PRO_COR?: string | null;

  @ApiPropertyOptional({ example: 1, nullable: true })
  COR_CODIGO?: number | null;

  @ApiPropertyOptional({ example: 1, nullable: true })
  PRO_EMBALAGEM?: number | null;

  @ApiPropertyOptional({ example: 1, nullable: true })
  PRO_VOLUMES?: number | null;

  @ApiPropertyOptional({ enum: ['S', 'N'], example: 'N' })
  PRO_GRADE?: 'S' | 'N';

  @ApiPropertyOptional({
    enum: ['A', 'I'],
    default: 'A',
    description: 'Situação do produto: A = Ativo, I = Inativo',
  })
  PRO_SITUACAO: 'A' | 'I';

  @ApiPropertyOptional({ example: 'P', default: 'P' })
  PRO_TIPO: string;

  @ApiPropertyOptional({ example: '00', default: '00' })
  PRO_TIPOITEM: string;

  @ApiPropertyOptional({ example: 1, nullable: true })
  END_CODIGO?: number | null;

  @ApiPropertyOptional({ example: 94, default: 94 })
  GEN_CODIGO: number;

  @ApiPropertyOptional({ example: '85362000', nullable: true })
  PRO_NCM?: string | null;

  @ApiPropertyOptional({ enum: ['S', 'N'], default: 'S' })
  PRO_TABELA: 'S' | 'N';

  @ApiPropertyOptional({ example: 1, nullable: true })
  PAT_CODIGO?: number | null;

  @ApiPropertyOptional({ example: '500MG', nullable: true })
  PRO_CONCENTRACAO?: string | null;

  @ApiPropertyOptional({ example: 'Uso residencial e comercial', nullable: true })
  PRO_APLICACAO?: string | null;

  @ApiPropertyOptional({ example: 'Observação cadastral', nullable: true })
  PRO_OBS?: string | null;

  @ApiPropertyOptional({ example: 'Especificação técnica completa', nullable: true })
  PRO_ESPECIFICACAO?: string | null;

  @ApiPropertyOptional({ example: 'Informações adicionais', nullable: true })
  PRO_INFADICIONAIS?: string | null;

  @ApiPropertyOptional({ example: 0.25, default: 0 })
  PRO_PESO: number;

  @ApiPropertyOptional({ example: 0.2, nullable: true })
  PRO_PESOLIQUIDO?: number | null;

  @ApiPropertyOptional({ example: 10, nullable: true })
  PRO_ALTURA?: number | null;

  @ApiPropertyOptional({ example: 5, nullable: true })
  PRO_LARGURA?: number | null;

  @ApiPropertyOptional({ example: 8, nullable: true })
  PRO_COMPRIMENTO?: number | null;

  @ApiPropertyOptional({ example: 0.0004, nullable: true })
  PRO_CUBAGEM?: number | null;

  @ApiPropertyOptional({ enum: ['S', 'N'], example: 'N' })
  PRO_FRACIONADO?: 'S' | 'N';

  @ApiPropertyOptional({ enum: ['S', 'N'], example: 'N' })
  PRO_KIT?: 'S' | 'N';

  @ApiPropertyOptional({ enum: ['S', 'N'], example: 'N' })
  PRO_BALANCA?: 'S' | 'N';

  @ApiPropertyOptional({ enum: ['S', 'N'], example: 'S' })
  PRO_MONTAGEM?: 'S' | 'N';

  @ApiPropertyOptional({ enum: ['S', 'N'], example: 'N' })
  PRO_ECOMMERCE?: 'S' | 'N';

  @ApiPropertyOptional({ enum: ['S', 'N'], example: 'S' })
  PRO_ATIVOCOMPRAR?: 'S' | 'N';

  @ApiPropertyOptional({ enum: ['S', 'N'], example: 'N' })
  PRO_GARANTIAESTENDIDA?: 'S' | 'N';

  @ApiPropertyOptional({ example: 12, nullable: true })
  PRO_PRAZOGARANTIA?: number | null;

  @ApiPropertyOptional({ example: 'T' })
  PRO_IAT?: string;

  @ApiPropertyOptional({ example: 'T' })
  PRO_IPPT?: string;

  @ApiPropertyOptional({ example: 'A' })
  PRO_ROTATIVIDADE?: string;

  @ApiPropertyOptional({ example: '1' })
  PRO_SEGMENTO?: string;

  @ApiPropertyOptional({ example: 'FAB-01', nullable: true })
  FAB_CODIGO?: string | null;

  @ApiPropertyOptional({ example: 'https://exemplo.com/produto', nullable: true })
  PRO_LINK?: string | null;

  @ApiPropertyOptional({ example: 12.72, nullable: true })
  PRO_PRCCOMPRA?: number | null;

  @ApiPropertyOptional({ example: 11.41, nullable: true })
  PRO_PRCCOMPRAANT?: number | null;

  @ApiPropertyOptional({ example: 12.72, nullable: true })
  PRO_PRCCOMPRABRUTO?: number | null;

  @ApiPropertyOptional({ example: 12.72, nullable: true })
  PRO_PRCCOMPRAFISCAL?: number | null;

  @ApiPropertyOptional({ example: 12.72, nullable: true })
  PRO_PRCCOMPRALIQUIDO?: number | null;

  @ApiPropertyOptional({ example: 13.0, nullable: true })
  PRO_PRCTRANSFERENCIA?: number | null;

  @ApiPropertyOptional({ example: 16.4889, nullable: true })
  PRO_CUSTOFISCAL?: number | null;

  @ApiPropertyOptional({ example: 16.4889, nullable: true })
  PRO_PRCCUSTO?: number | null;

  @ApiPropertyOptional({ example: 18.0, nullable: true })
  PRO_PRCVENDALUCROZERO?: number | null;

  @ApiPropertyOptional({ example: 18.0, nullable: true })
  PRO_ICMS?: number | null;

  @ApiPropertyOptional({ example: 0, nullable: true })
  PRO_IPI?: number | null;

  @ApiPropertyOptional({ example: 0, nullable: true })
  PRO_REDUCAOICMS?: number | null;

  @ApiPropertyOptional({ example: 0, nullable: true })
  PRO_ICMSST?: number | null;

  @ApiPropertyOptional({ example: 21, nullable: true })
  PRO_MAVISTA?: number | null;

  @ApiPropertyOptional({ example: 16, nullable: true })
  PRO_MAPRAZO?: number | null;

  @ApiPropertyOptional({ example: 1.5, nullable: true })
  PRO_MARKUPMULTIPLICADOR?: number | null;

  @ApiPropertyOptional({ example: 1.4, nullable: true })
  PRO_MARKUPMULTIPLICADOR2?: number | null;
}
