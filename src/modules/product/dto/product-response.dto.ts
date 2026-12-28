import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty({ example: 101, description: 'Código do produto' })
  PRO_CODIGO: number;

  @ApiProperty({ example: '7891234567890', description: 'Código de barras' })
  PRO_CODIGOBAR: string;

  @ApiProperty({
    example: 'Produto Exemplo',
    description: 'Descrição do produto',
  })
  PRO_DESCRICAO: string;

  @ApiPropertyOptional({
    example: 'UN',
    description: 'Unidade de medida do produto (ex: UN, KG, CX, LT)',
  })
  PRO_UNIDADE?: string | null;

  @ApiProperty({ example: 1, description: 'Código da marca' })
  MAR_CODIGO: number;

  @ApiProperty({ example: 'Marca Exemplo', description: 'Descrição da marca' })
  MAR_DESCRICAO: string;

  @ApiProperty({ example: 1, description: 'Código do grupo' })
  GRU_CODIGO: number;

  @ApiProperty({ example: 'Grupo Exemplo', description: 'Descrição do grupo' })
  GRU_DESCRICAO: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'Código do fornecedor/credor',
  })
  CRE_CODIGO?: number | null;

  @ApiPropertyOptional({
    example: 'Distribuidora Exemplo LTDA',
    description: 'Nome ou razão social do fornecedor/credor',
  })
  CRE_NOME?: string | null;

  @ApiProperty({ example: 50, description: 'Estoque atual' })
  EST_ATUAL: number;

  @ApiProperty({ example: 50, description: 'Estoque de apoio' })
  EST_APOIO: number;

  @ApiProperty({ example: 19.99, description: 'Preço 1' })
  PRECO: number;

  @ApiProperty({
    example: '2026-01-01',
    description: 'Data de Alteração do estoque',
  })
  EST_DTALTERACAO: string;

  @ApiProperty({ example: 10.0, description: 'Preço de compra' })
  PRO_PRCCOMPRA: number;

  @ApiProperty({ example: 12.5, description: 'Preço de custo gerencial' })
  PRO_PRCCUSTO: number;

  @ApiProperty({ example: 11.0, description: 'Preço de compra fiscal' })
  PRO_PRCCOMPRAFISCAL: number;

  @ApiProperty({ example: 13.0, description: 'Preço de custo fiscal' })
  PRO_CUSTOFISCAL: number;

  @ApiPropertyOptional({
    example: 'Descrição detalhada e especificações técnicas completas do produto.',
    description: 'Descrição longa / especificação do produto',
  })
  PRO_ESPECIFICACAO?: string | null;

  @ApiPropertyOptional({ example: 15.0, description: 'Altura do produto' })
  PRO_ALTURA?: number | null;

  @ApiPropertyOptional({ example: 20.0, description: 'Largura do produto' })
  PRO_LARGURA?: number | null;

  @ApiPropertyOptional({
    example: 30.0,
    description: 'Comprimento / profundidade do produto',
  })
  PRO_COMPRIMENTO?: number | null;

  @ApiPropertyOptional({ example: 1.5, description: 'Peso do produto' })
  PRO_PESO?: number | null;

  @ApiPropertyOptional({ example: 'Azul', description: 'Cor do produto' })
  PRO_COR?: string | null;
}

export class ProductDetailResponseDto {
  @ApiProperty({ example: 101, description: 'Código do produto' })
  PRO_CODIGO: number;

  @ApiProperty({ example: '7891234567890', description: 'Código de barras' })
  PRO_CODIGOBAR: string;

  @ApiPropertyOptional({
    example: 'UN',
    description: 'Unidade de medida do produto (ex: UN, KG, CX, LT)',
  })
  PRO_UNIDADE?: string | null;

  @ApiPropertyOptional({
    example: 1,
    description: 'Código do fornecedor/credor',
  })
  CRE_CODIGO?: number | null;

  @ApiPropertyOptional({
    example: 'Distribuidora Exemplo LTDA',
    description: 'Nome ou razão social do fornecedor/credor',
  })
  CRE_NOME?: string | null;

  @ApiProperty({ example: 10.0, description: 'Preço de compra' })
  PRO_PRCCOMPRA: number;

  @ApiProperty({ example: 12.5, description: 'Preço de custo gerencial' })
  PRO_PRCCUSTO: number;

  @ApiProperty({ example: 11.0, description: 'Preço de compra fiscal' })
  PRO_PRCCOMPRAFISCAL: number;

  @ApiProperty({ example: 13.0, description: 'Preço de custo fiscal' })
  PRO_CUSTOFISCAL: number;

  @ApiProperty({ example: 19.99, description: 'Preço 1' })
  PRO_PRECO1: number;

  @ApiPropertyOptional({
    example: 'Descrição detalhada e especificações técnicas completas do produto.',
    description: 'Descrição longa / especificação do produto',
  })
  PRO_ESPECIFICACAO?: string | null;

  @ApiPropertyOptional({ example: 15.0, description: 'Altura do produto' })
  PRO_ALTURA?: number | null;

  @ApiPropertyOptional({ example: 20.0, description: 'Largura do produto' })
  PRO_LARGURA?: number | null;

  @ApiPropertyOptional({
    example: 30.0,
    description: 'Comprimento / profundidade do produto',
  })
  PRO_COMPRIMENTO?: number | null;

  @ApiPropertyOptional({ example: 1.5, description: 'Peso do produto' })
  PRO_PESO?: number | null;

  @ApiPropertyOptional({ example: 'Azul', description: 'Cor do produto' })
  PRO_COR?: string | null;
}

export class ProductBarcodeResponseDto {
  @ApiProperty({ example: 101, description: 'Código do produto' })
  PRO_CODIGO: number;

  @ApiProperty({ example: '7891234567890', description: 'Código de barras' })
  PRO_CODIGOBAR: string;

  @ApiProperty({
    example: 'Produto Exemplo',
    description: 'Descrição do produto',
  })
  PRO_DESCRICAO: string;

  @ApiPropertyOptional({
    example: 'UN',
    description: 'Unidade de medida do produto (ex: UN, KG, CX, LT)',
  })
  PRO_UNIDADE?: string | null;

  @ApiProperty({ example: 1, description: 'Código da marca' })
  MAR_CODIGO: number;

  @ApiProperty({ example: 'Marca Exemplo', description: 'Descrição da marca' })
  MAR_DESCRICAO: string;

  @ApiProperty({ example: 1, description: 'Código do grupo' })
  GRU_CODIGO: number;

  @ApiProperty({ example: 'Grupo Exemplo', description: 'Descrição do grupo' })
  GRU_DESCRICAO: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'Código do fornecedor/credor',
  })
  CRE_CODIGO?: number | null;

  @ApiPropertyOptional({
    example: 'Distribuidora Exemplo LTDA',
    description: 'Nome ou razão social do fornecedor/credor',
  })
  CRE_NOME?: string | null;

  @ApiProperty({ example: 50, description: 'Estoque total' })
  ESTOQUE: number;

  @ApiProperty({ example: 19.99, description: 'Preço 1' })
  PRECO: number;

  @ApiProperty({ example: 17.5, description: 'Preço 2' })
  PRECO2: number;
}

export class ProductBrandResponseDto {
  @ApiProperty({ example: 1, description: 'Código da marca' })
  MAR_CODIGO: number;

  @ApiProperty({ example: 'Marca Exemplo', description: 'Descrição da marca' })
  MAR_DESCRICAO: string;
}

export class ProductGroupResponseDto {
  @ApiProperty({ example: 1, description: 'Código do grupo' })
  GRU_CODIGO: number;

  @ApiProperty({ example: 'Grupo Exemplo', description: 'Descrição do grupo' })
  GRU_DESCRICAO: string;
}

export class ProductMutationResponseDto {
  @ApiProperty({ example: '101', description: 'Código do produto' })
  PRO_CODIGO: string;

  @ApiProperty({
    example: 'DISJUNTOR MONOPOLAR 50A',
    description: 'Descrição do produto',
  })
  PRO_DESCRICAO: string;

  @ApiProperty({
    example: 'DISJUNTOR MONOPOLAR 50A',
    description: 'Descrição fiscal do produto',
  })
  PRO_DESCFISCAL: string;

  @ApiProperty({ example: 14, description: 'Código do grupo' })
  GRU_CODIGO: number;

  @ApiProperty({ example: 1, description: 'Código da marca' })
  MAR_CODIGO: number;

  @ApiProperty({ example: 0, description: 'Código do fornecedor/credor' })
  CRE_CODIGO: number;

  @ApiProperty({ example: 'A', description: 'Situação (A=Ativo, I=Inativo)' })
  PRO_SITUACAO: string;

  @ApiPropertyOptional({ example: 'UN', nullable: true })
  PRO_UNIDADE?: string | null;

  @ApiPropertyOptional({ example: '7891234567890', nullable: true })
  PRO_CODIGOBAR?: string | null;

  @ApiPropertyOptional({ example: 12.72, nullable: true })
  PRO_PRCCOMPRA?: number | null;

  @ApiPropertyOptional({ example: 16.4889, nullable: true })
  PRO_PRCCUSTO?: number | null;

  @ApiPropertyOptional({ example: '2026-12-28', nullable: true })
  PRO_DATACADASTRO?: string | null;

  @ApiPropertyOptional({ example: '2026-12-28', nullable: true })
  PRO_DATAALTERACAO?: string | null;
}

export class ProductPricesStoreResultDto {
  @ApiProperty({ example: 1, description: 'Código da loja' })
  LOJ_CODIGO: number;

  @ApiPropertyOptional({ example: 29.9, nullable: true })
  PRO_PRECO1?: number | null;

  @ApiPropertyOptional({ example: 27.9, nullable: true })
  PRO_PRECO2?: number | null;

  @ApiPropertyOptional({ example: '2026-12-28', nullable: true })
  EST_DTALTERACAO?: string | null;
}

export class ProductPricesMutationResponseDto {
  @ApiProperty({ example: '101', description: 'Código do produto' })
  PRO_CODIGO: string;

  @ApiProperty({
    type: [ProductPricesStoreResultDto],
    description: 'Preços atualizados por loja',
  })
  PRECOS: ProductPricesStoreResultDto[];
}
