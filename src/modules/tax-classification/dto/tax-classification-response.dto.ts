import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class TaxClassificationResponseDto {
  @ApiProperty({ example: 1, description: 'Código da classificação tributária (CCT_CODIGO)' })
  CCT_CODIGO: number;

  @ApiProperty({ example: 10, description: 'Código do item/grupo IBS/CBS (CIC_CODIGO)' })
  CIC_CODIGO: number;

  @ApiPropertyOptional({
    example: 'Tributação integral pelo IBS e CBS',
    description: 'Descrição da classificação tributária',
    nullable: true,
  })
  CCT_DESCRICAO?: string | null;

  @ApiPropertyOptional({
    example: 0.0,
    description: 'Percentual de redução da base de cálculo',
    nullable: true,
  })
  CCT_REDUCAO?: number | null;

  @ApiPropertyOptional({
    example: 60.0,
    description: 'Percentual de redução IBS',
    nullable: true,
  })
  CCT_PERCREDIBS?: number | null;

  @ApiPropertyOptional({
    example: 60.0,
    description: 'Percentual de redução CBS',
    nullable: true,
  })
  CCT_PERCREDCBS?: number | null;
}
