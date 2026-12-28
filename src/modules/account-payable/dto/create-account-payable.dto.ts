import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ZodDto } from 'src/common/validation/zod-dto';
import { z } from 'zod';

const dateStrSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato inválido de data. Use YYYY-MM-DD');

const optDateStrSchema = dateStrSchema.nullable().optional();
const optNonNegNum = z.number().nonnegative().nullable().optional();
const optInt = z.number().int().nullable().optional();
const flagSN = z.enum(['S', 'N']);

export const BaseAccountPayableSchema = z.object({
  CRE_CODIGO: z
    .number()
    .int('CRE_CODIGO deve ser inteiro')
    .positive('CRE_CODIGO deve ser positivo'),
  PAG_VALOR: z.number().nonnegative('PAG_VALOR deve ser maior ou igual a zero'),
  PAG_DATAVENC: dateStrSchema,

  FPG_CODIGO: z.number().int().optional(),
  LOJ_CODIGO: z.number().int().positive().optional(),
  PAG_SITUACAO: z.enum(['A', 'L', 'C']).optional(),
  PAG_DATAMOV: dateStrSchema.optional(),
  PAG_TOTAL: z.number().nonnegative().optional(),

  CEN_CODIGO: optInt,
  PED_NUMERO: optInt,
  ODS_NUMERO: optInt,
  EVC_CODIGO: optInt,
  PCC_CODIGODVP: z.string().trim().max(30).nullable().optional(),
  PCC_CODIGOCDP: z.string().trim().max(30).nullable().optional(),
  BEM_NUMERO: optInt,
  BEN_CODIGO: optInt,

  PAG_DOCUMENTO: z.string().trim().max(30).nullable().optional(),
  PAG_TITULO: z.string().trim().max(30).nullable().optional(),
  PAG_NF: z.string().trim().max(15).nullable().optional(),
  PAG_TIPODOC: z.string().trim().max(1).optional(),
  PAG_HISTORICO: z.string().trim().max(60).nullable().optional(),
  PAG_OBS: z.string().trim().max(500).nullable().optional(),
  PAG_LOTE: optInt,

  BAN_CONTA: z.string().trim().max(12).nullable().optional(),
  PAG_DATAPAG: optDateStrSchema,
  PAG_DATACOMPETENCIA: optDateStrSchema,
  PAG_PORCONTA: optNonNegNum,
  PAG_VALORTESOURARIA: optNonNegNum,
  PAG_VALORBANCO: optNonNegNum,
  PAG_VALORTESOURARIACHEQUE: optNonNegNum,
  PAG_VRDESCACRESC: optNonNegNum,
  PAG_VALORACRESCIMO: optNonNegNum,
  PAG_VALORMULTA: optNonNegNum,
  PAG_CHEQUE: z.string().trim().max(15).nullable().optional(),
  PAG_PENDENCIA: flagSN.optional(),
  PAG_PROVISAOCONTABIL: flagSN.optional(),
});

export const CreateAccountPayableSchema = BaseAccountPayableSchema.extend({
  FPG_CODIGO: z.number().int().default(5),
  PAG_SITUACAO: z.enum(['A', 'L', 'C']).default('A'),
  PAG_TIPODOC: z.string().trim().max(1).default('F'),
}).strict();

export class CreateAccountPayableDto extends ZodDto(CreateAccountPayableSchema) {
  @ApiProperty({ example: 200, description: 'Código do credor/fornecedor' })
  CRE_CODIGO: number;

  @ApiProperty({ example: 350.0, description: 'Valor principal do título' })
  PAG_VALOR: number;

  @ApiProperty({ example: '2026-12-31', description: 'Data de vencimento (YYYY-MM-DD)' })
  PAG_DATAVENC: string;

  @ApiPropertyOptional({ example: 5, default: 5, description: 'Forma de pagamento' })
  FPG_CODIGO: number;

  @ApiPropertyOptional({
    example: 1,
    description:
      'Código da loja (padrão: loja do token ou 1; em tokens H2M, deve corresponder à loja do token)',
  })
  LOJ_CODIGO?: number;

  @ApiPropertyOptional({
    enum: ['A', 'L', 'C'],
    default: 'A',
    description: 'Situação (A=Aberto, L=Liquidado, C=Cancelado)',
  })
  PAG_SITUACAO: 'A' | 'L' | 'C';

  @ApiPropertyOptional({
    example: '2026-12-28',
    description: 'Data do movimento (YYYY-MM-DD). Se omitida, assume a data atual.',
  })
  PAG_DATAMOV?: string;

  @ApiPropertyOptional({
    example: '2026-12-28',
    nullable: true,
    description: 'Data de competência (YYYY-MM-DD). Se omitida no POST, assume PAG_DATAMOV.',
  })
  PAG_DATACOMPETENCIA?: string | null;

  @ApiPropertyOptional({
    example: 350.0,
    description:
      'Valor total do título. Se omitido no POST, é calculado como PAG_VALOR + (PAG_VALORACRESCIMO ?? 0) + (PAG_VALORMULTA ?? 0) - (PAG_VRDESCACRESC ?? 0).',
  })
  PAG_TOTAL?: number;

  @ApiPropertyOptional({ example: 'F', default: 'F' })
  PAG_TIPODOC: string;

  @ApiPropertyOptional({ example: 'FAT-9901', nullable: true })
  PAG_DOCUMENTO?: string | null;

  @ApiPropertyOptional({ example: 'Compra de materiais', nullable: true })
  PAG_HISTORICO?: string | null;

  @ApiPropertyOptional({ example: 'Observação do pagamento', nullable: true })
  PAG_OBS?: string | null;
}
