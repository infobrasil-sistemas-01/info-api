import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AccountPayableSummaryResponseDto {
  @ApiProperty({
    example: 100,
    description: 'Número do documento de conta a pagar',
  })
  PAG_NUMERO: number;

  @ApiPropertyOptional({
    example: 'TIT-100',
    description: 'Número do título',
    nullable: true,
  })
  PAG_TITULO?: string | null;

  @ApiPropertyOptional({
    example: 'NF 123',
    description: 'Documento original',
    nullable: true,
  })
  PAG_DOCUMENTO?: string | null;

  @ApiPropertyOptional({
    example: '12345',
    description: 'Número da NF-e vinculada',
    nullable: true,
  })
  PAG_NF?: string | null;

  @ApiPropertyOptional({
    example: 10,
    description: 'Código do centro de custo',
    nullable: true,
  })
  CEN_CODIGO?: number | null;

  @ApiPropertyOptional({
    example: 'IMPOSTOS E TAXAS',
    description: 'Descrição do centro de custo',
    nullable: true,
  })
  CEN_DESCRICAO?: string | null;

  @ApiProperty({ example: 50, description: 'Código do credor' })
  CRE_CODIGO: number;

  @ApiProperty({ example: 'Credor Teste', description: 'Nome do credor' })
  CRE_NOME: string;

  @ApiProperty({ example: 1500.5, description: 'Valor da conta' })
  PAG_VALOR: number;

  @ApiProperty({
    example: 'A',
    description: 'Situação (A - Aberto, L - Liquidado)',
  })
  PAG_SITUACAO: string;

  @ApiProperty({
    example: '2024-12-31T00:00:00.000Z',
    description: 'Data de vencimento',
  })
  PAG_DATAVENC: string;

  @ApiPropertyOptional({
    example: '2024-12-31T00:00:00.000Z',
    description: 'Data do pagamento',
    nullable: true,
  })
  PAG_DATAPAG?: string | null;
}

export class AccountPayableDetailResponseDto extends AccountPayableSummaryResponseDto {
  @ApiProperty({ example: 1, description: 'Código da loja' })
  LOJ_CODIGO: number;

  @ApiProperty({ example: 5, description: 'Código da forma de pagamento' })
  FPG_CODIGO: number;

  @ApiProperty({
    example: '12345-6',
    description: 'Conta bancária',
    required: false,
  })
  BAN_CONTA?: string;

  @ApiProperty({
    example: 0,
    description: 'Valor pago por conta',
    required: false,
  })
  PAG_PORCONTA?: number;

  @ApiProperty({
    example: 'Pagamento referente à compra X',
    description: 'Histórico da conta',
    required: false,
  })
  PAG_HISTORICO?: string;

  @ApiProperty({
    example: '2024-01-01T00:00:00.000Z',
    description: 'Data do movimento',
  })
  PAG_DATAMOV: string;

  @ApiProperty({
    example: 0,
    description: 'Valor pago via tesouraria',
    required: false,
  })
  PAG_VALORTESOURARIA?: number;

  @ApiProperty({
    example: 1500.5,
    description: 'Valor pago via banco',
    required: false,
  })
  PAG_VALORBANCO?: number;

  @ApiProperty({ example: 1500.5, description: 'Valor total' })
  PAG_TOTAL: number;
}
