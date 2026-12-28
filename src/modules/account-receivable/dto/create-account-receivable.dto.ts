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

export const BaseAccountReceivableSchema = z.object({
  REC_DOC: z
    .string()
    .trim()
    .min(1, 'REC_DOC é obrigatório')
    .max(30, 'REC_DOC deve ter no máximo 30 caracteres'),
  CLI_CODIGO: z
    .number()
    .int('CLI_CODIGO deve ser inteiro')
    .positive('CLI_CODIGO deve ser positivo'),
  REC_DATAVENC: dateStrSchema,
  REC_VALOR: z.number().nonnegative('REC_VALOR deve ser maior ou igual a zero'),

  FPG_CODIGO: z.number().int().optional(),
  LOJ_CODIGO: z.number().int().positive().optional(),
  REC_SITUACAO: z.enum(['A', 'L', 'C']).optional(),
  REC_DATALANC: dateStrSchema.optional(),

  VEN_NUMERO: optInt,
  PRE_CODIGO: optInt,
  FUN_CODIGO: optInt,
  DES_CODIGO: optInt,
  MTC_CODIGO: optInt,
  EVC_CODIGO: optInt,
  PCC_CODIGODVP: z.string().trim().max(30).nullable().optional(),
  PCC_CODIGOCDP: z.string().trim().max(30).nullable().optional(),

  BAN_CONTA: z.string().trim().max(12).nullable().optional(),
  CBA_CONTA: z.string().trim().max(12).nullable().optional(),
  REC_DATAPAG: optDateStrSchema,
  REC_VALORPAGO: optNonNegNum,
  REC_PORCONTA: optNonNegNum,
  REC_VALORMULTA: optNonNegNum,
  REC_VALORDESC: optNonNegNum,
  REC_VALORJUROS: optNonNegNum,
  REC_JUROS: optNonNegNum,
  REC_VALORTARIFA: optNonNegNum,
  REC_PERCDESCFINANCEIRO: optNonNegNum,
  REC_VALORORIG: optNonNegNum,
  REC_DATAVENCORIG: optDateStrSchema,

  REC_TIPODOC: z.string().trim().max(1).nullable().optional(),
  REC_DOCORIGEM: z.string().trim().max(1).optional(),
  REC_TIPOMOV: z.string().trim().max(1).nullable().optional(),
  REC_NUMNF: optInt,
  REC_NUMPEDEXT: z.string().trim().max(30).nullable().optional(),
  REC_NUMOSEXT: z.string().trim().max(30).nullable().optional(),
  REC_MESREF: z.string().trim().max(7).nullable().optional(),
  REC_LOTE: optInt,
  REC_CHEQUE: z.string().trim().max(15).nullable().optional(),
  REC_DATAEMISSAOCHQ: optDateStrSchema,
  REC_CARTAO: z.string().trim().max(150).nullable().optional(),
  REC_RESUMOCARTAO: z.string().trim().max(150).nullable().optional(),

  REC_NOSSONUMBANCOBOLETO: z.string().trim().max(25).nullable().optional(),
  REC_QRCODEPIX: z.string().trim().max(1000).nullable().optional(),
  REC_IDCOBRANCA: z.string().trim().max(100).nullable().optional(),
  REC_URLFATURA: z.string().trim().max(500).nullable().optional(),
  REC_URLDOWNLOAD: z.string().trim().max(500).nullable().optional(),

  REC_ANTECIPADO: flagSN.optional(),
  REC_PROTESTO: flagSN.optional(),
  REC_INCOBRAVEL: flagSN.optional(),
  REC_COBRANCATERCEIROS: flagSN.optional(),
  REC_OBSERVACOES: z.string().trim().max(1000).nullable().optional(),
});

export const CreateAccountReceivableSchema = BaseAccountReceivableSchema.extend({
  FPG_CODIGO: z.number().int().default(5),
  REC_SITUACAO: z.enum(['A', 'L', 'C']).default('A'),
  REC_DOCORIGEM: z.string().trim().max(1).default('1'),
}).strict();

export class CreateAccountReceivableDto extends ZodDto(
  CreateAccountReceivableSchema,
) {
  @ApiProperty({ example: 'NF-1020/1', description: 'Número do documento' })
  REC_DOC: string;

  @ApiProperty({ example: 1001, description: 'Código do cliente' })
  CLI_CODIGO: number;

  @ApiProperty({ example: '2026-12-31', description: 'Data de vencimento (YYYY-MM-DD)' })
  REC_DATAVENC: string;

  @ApiProperty({ example: 150.0, description: 'Valor do título' })
  REC_VALOR: number;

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
  REC_SITUACAO: 'A' | 'L' | 'C';

  @ApiPropertyOptional({
    example: '2026-12-28',
    description: 'Data de lançamento (YYYY-MM-DD). Se omitida, assume a data atual.',
  })
  REC_DATALANC?: string;

  @ApiPropertyOptional({
    example: 150.0,
    nullable: true,
    description: 'Valor original. Se omitido no POST, assume REC_VALOR.',
  })
  REC_VALORORIG?: number | null;

  @ApiPropertyOptional({
    example: '2026-12-31',
    nullable: true,
    description: 'Vencimento original. Se omitido no POST, assume REC_DATAVENC.',
  })
  REC_DATAVENCORIG?: string | null;

  @ApiPropertyOptional({ example: '1', default: '1' })
  REC_DOCORIGEM: string;

  @ApiPropertyOptional({ example: 1234, nullable: true })
  VEN_NUMERO?: number | null;

  @ApiPropertyOptional({ example: 10, nullable: true })
  FUN_CODIGO?: number | null;

  @ApiPropertyOptional({ example: '001-1234', nullable: true })
  BAN_CONTA?: string | null;

  @ApiPropertyOptional({ example: 'Parcela referente ao pedido #10', nullable: true })
  REC_OBSERVACOES?: string | null;
}
