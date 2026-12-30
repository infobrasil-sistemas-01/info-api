import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CostCenterResponseDto {
  @ApiProperty({ example: 1, description: 'Código do centro de custo (CEN_CODIGO)' })
  CEN_CODIGO: number;

  @ApiProperty({ example: 'IMPOSTOS E TAXAS', description: 'Descrição do centro de custo' })
  CEN_DESCRICAO: string;

  @ApiProperty({ example: 1, description: 'Código do grupo de centro de custo (GRC_CODIGO)' })
  GRC_CODIGO: number;

  @ApiPropertyOptional({ example: 'S', nullable: true })
  CEN_DESPESA?: string | null;

  @ApiPropertyOptional({ example: 5000.0, nullable: true })
  CEN_VALORPREVISAO?: number | null;

  @ApiProperty({ example: 'A', description: 'Situação (A = Ativo, I = Inativo)' })
  CEN_SITUACAO: string;

  @ApiPropertyOptional({ example: '001-1234', nullable: true })
  BAN_CONTA?: string | null;

  @ApiPropertyOptional({ example: 'N', nullable: true })
  CEN_RATEIO?: string | null;

  @ApiPropertyOptional({ example: 'D', nullable: true })
  CEN_DESTINOFINANCEIRO?: string | null;

  @ApiPropertyOptional({ example: 'S', nullable: true })
  CEN_PARTICIPADRE?: string | null;

  @ApiPropertyOptional({ example: 'F', nullable: true })
  CEN_TIPODESPESA?: string | null;
}
