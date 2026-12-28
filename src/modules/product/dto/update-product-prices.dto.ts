import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ZodDto } from 'src/common/validation/zod-dto';
import { z } from 'zod';

const optNonNegNum = z.number().nonnegative().nullable().optional();
const optInt = z.number().int().nullable().optional();
const dateStrSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato inválido de data. Use YYYY-MM-DD')
  .nullable()
  .optional();
const timeStrSchema = z
  .string()
  .regex(/^\d{2}:\d{2}(:\d{2})?$/, 'Formato inválido de hora. Use HH:mm ou HH:mm:ss')
  .nullable()
  .optional();

const tablePriceFields: Record<string, z.ZodTypeAny> = {};
for (let i = 1; i <= 12; i++) {
  tablePriceFields[`PRO_PRECO${i}`] = optNonNegNum;
  tablePriceFields[`PRO_PRECOP${i}`] = optNonNegNum;
  tablePriceFields[`PRO_DESCONTO${i}`] = optNonNegNum;
  tablePriceFields[`PRO_PERCDESC${i}`] = optNonNegNum;
  tablePriceFields[`PRO_COMISSAO${i}`] = optNonNegNum;
  tablePriceFields[`EST_QTDINI${i}`] = optNonNegNum;
  tablePriceFields[`EST_QTDFIN${i}`] = optNonNegNum;
}
for (let i = 1; i <= 4; i++) {
  tablePriceFields[`PRO_PERCACRESC${i}`] = optNonNegNum;
  tablePriceFields[`PRO_PRECOANT${i}`] = optNonNegNum;
}

export const ProductStorePriceItemSchema = z
  .object({
    LOJ_CODIGO: z
      .number()
      .int('LOJ_CODIGO deve ser um número inteiro')
      .positive('LOJ_CODIGO deve ser positivo'),

    ...tablePriceFields,

    // Limites de Preço, Comissão e Localização Física
    PRO_PRECOMINIMO: optNonNegNum,
    PRO_PRCMEDIO: optNonNegNum,
    PRO_COMISSAO: optNonNegNum,
    PRO_RUA: z.string().trim().max(15).nullable().optional(),
    PRO_ENDERECO: z.string().trim().max(15).nullable().optional(),

    // Período Promocional
    EST_DTINIPROMOCAO: dateStrSchema,
    EST_DTFINPROMOCAO: dateStrSchema,
    EST_HRINIPROMOCAO: timeStrSchema,
    EST_HRFINPROMOCAO: timeStrSchema,
    PRO_MODELOPROMOCIONAL: z.string().trim().max(1).nullable().optional(),

    // Fiscais / Reforma Tributária (ESTOQUE)
    COF_CODIGO: optInt,
    PIS_CODIGO: optInt,
    IPI_COD_ENT: optInt,
    IPI_COD_SAI: optInt,
    PIS_CODIGOENT: optInt,
    COF_CODIGOENT: optInt,
    CAP_CODIGO: z.string().trim().max(10).nullable().optional(),
    ICM_CODIGO: optInt,
    PRO_IMPOSTO: z.string().trim().max(2).nullable().optional(),
    NAF_CFOP: optInt,
    NAF_CFOPENT: optInt,
    PRO_EMITEFISCO: z.enum(['S', 'N']).nullable().optional(),
    PRO_PERCIPI: optNonNegNum,
    PRO_FCP: z.enum(['S', 'N']).nullable().optional(),
    PRO_PERCMVA: optNonNegNum,
    TCS_CODIGO: z.string().trim().max(10).nullable().optional(),
    EST_ADREMCBS: optNonNegNum,
    EST_ADREMIBS: optNonNegNum,
    EST_PERCIS: optNonNegNum,
    EST_PERCIBSMUN: optNonNegNum,
    EST_PERCIBSUF: optNonNegNum,
    EST_PERCCBS: optNonNegNum,
    EST_PERCIBSSN: optNonNegNum,
    EST_PERCCBSSN: optNonNegNum,
  })
  .strict();

export const UpdateProductPricesSchema = z
  .object({
    PRECOS: z
      .array(ProductStorePriceItemSchema)
      .min(1, 'PRECOS deve conter ao menos uma loja'),
  })
  .strict();

export class ProductStorePriceItemDto {
  @ApiProperty({ example: 1, description: 'Código da loja (LOJ_CODIGO)' })
  LOJ_CODIGO: number;

  @ApiPropertyOptional({ example: 29.9, description: 'Preço tabela 1' })
  PRO_PRECO1?: number | null;

  @ApiPropertyOptional({ example: 27.9, description: 'Preço tabela 2' })
  PRO_PRECO2?: number | null;

  @ApiPropertyOptional({ example: 25.0, description: 'Preço promocional tabela 1' })
  PRO_PRECOP1?: number | null;

  @ApiPropertyOptional({ example: 2.0, description: 'Valor de desconto tabela 1' })
  PRO_DESCONTO1?: number | null;

  @ApiPropertyOptional({ example: 5.0, description: 'Percentual de desconto tabela 1' })
  PRO_PERCDESC1?: number | null;

  @ApiPropertyOptional({ example: 3.0, description: 'Comissão tabela 1' })
  PRO_COMISSAO1?: number | null;

  @ApiPropertyOptional({ example: 22.0, description: 'Preço mínimo permitido' })
  PRO_PRECOMINIMO?: number | null;

  @ApiPropertyOptional({ example: '2026-01-01', nullable: true })
  EST_DTINIPROMOCAO?: string | null;

  @ApiPropertyOptional({ example: '2026-01-31', nullable: true })
  EST_DTFINPROMOCAO?: string | null;

  @ApiPropertyOptional({ example: 'A-01', nullable: true })
  PRO_RUA?: string | null;

  @ApiPropertyOptional({ example: 'P-02', nullable: true })
  PRO_ENDERECO?: string | null;
}

export class UpdateProductPricesDto extends ZodDto(UpdateProductPricesSchema) {
  @ApiProperty({
    type: [ProductStorePriceItemDto],
    description:
      'Lista de configurações de preços e parâmetros comerciais/fiscais por loja. Campos de saldo de estoque são proibidos.',
  })
  PRECOS: ProductStorePriceItemDto[];
}
