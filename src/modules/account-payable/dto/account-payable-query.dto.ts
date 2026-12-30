import { ApiPropertyOptional } from '@nestjs/swagger';
import { ZodDto } from 'src/common/validation/zod-dto';
import { z } from 'zod';

export enum AccountPayableSituation {
  ABERTO = 'A',
  LIQUIDADO = 'L',
}

export const AccountPayableQuerySchema = z.object({
  page: z.coerce.number().min(1).optional(),
  pageSize: z.coerce.number().min(1).optional(),
  storeId: z.coerce.number().optional(),
  supplierId: z.coerce.number().optional(),
  costCenterId: z.coerce.number().int().optional(),
  situation: z.nativeEnum(AccountPayableSituation).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  paymentStartDate: z.string().optional(),
  paymentEndDate: z.string().optional(),
});

export class AccountPayableQueryDto extends ZodDto(AccountPayableQuerySchema) {
  @ApiPropertyOptional({
    description: 'Página atual',
    default: 1,
    type: Number,
  })
  page?: number;

  @ApiPropertyOptional({
    description: 'Registros por página',
    default: 10,
    type: Number,
  })
  pageSize?: number;

  @ApiPropertyOptional({
    description: 'Código da loja (LOJ_CODIGO)',
    type: Number,
  })
  storeId?: number;

  @ApiPropertyOptional({
    description: 'Código do fornecedor/credor (CRE_CODIGO)',
    type: Number,
  })
  supplierId?: number;

  @ApiPropertyOptional({
    description: 'Código do centro de custo (CEN_CODIGO)',
    type: Number,
  })
  costCenterId?: number;

  @ApiPropertyOptional({
    enum: AccountPayableSituation,
    description: 'Situação da conta (A - Aberto, L - Liquidado)',
  })
  situation?: AccountPayableSituation;

  @ApiPropertyOptional({
    description: 'Data de vencimento inicial (YYYY-MM-DD)',
    type: String,
  })
  startDate?: string;

  @ApiPropertyOptional({
    description: 'Data de vencimento final (YYYY-MM-DD)',
    type: String,
  })
  endDate?: string;

  @ApiPropertyOptional({
    description: 'Data de pagamento inicial (YYYY-MM-DD)',
    type: String,
  })
  paymentStartDate?: string;

  @ApiPropertyOptional({
    description: 'Data de pagamento final (YYYY-MM-DD)',
    type: String,
  })
  paymentEndDate?: string;
}
