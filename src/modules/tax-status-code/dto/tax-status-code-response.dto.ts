import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class TaxStatusCodeResponseDto {
  @ApiProperty({ example: 1, description: 'Código CST IBS/CBS (CIC_CODIGO)' })
  CIC_CODIGO: number;

  @ApiPropertyOptional({
    example: 'Tributação integral pelo IBS e CBS',
    description: 'Descrição do CST IBS/CBS (CIC_DESCRICAO)',
    nullable: true,
  })
  CIC_DESCRICAO?: string | null;
}
