import { CreateProductSchema } from './create-product.dto';
import { UpdateProductSchema } from './update-product.dto';
import { UpdateProductPricesSchema } from './update-product-prices.dto';

describe('Product Mutation DTOs', () => {
  describe('CreateProductSchema', () => {
    const validMinimal = {
      PRO_DESCRICAO: 'DISJUNTOR MONOPOLAR 50A',
      GRU_CODIGO: 14,
    };

    test.each([
      ['minimal payload (auto PRO_CODIGO)', validMinimal],
      [
        'explicit PRO_CODIGO (e.g. barcode)',
        {
          ...validMinimal,
          PRO_CODIGO: '7891234567890',
          PRO_DESCFISCAL: 'DISJUNTOR 50A',
          PRO_PRCCOMPRA: 12.72,
          PRO_PRCCUSTO: 16.4889,
        },
      ],
    ])('should accept %s', (_, input) => {
      expect(() => CreateProductSchema.parse(input)).not.toThrow();
    });

    test.each([
      ['missing PRO_DESCRICAO', { GRU_CODIGO: 14 }],
      ['missing GRU_CODIGO', { PRO_DESCRICAO: 'PRODUTO' }],
      [
        'stock balance field EST_ATUAL on create',
        { ...validMinimal, EST_ATUAL: 10 },
      ],
      [
        'price field PRO_PRECO1 on create',
        { ...validMinimal, PRO_PRECO1: 29.9 },
      ],
    ])('should reject %s', (_, input) => {
      expect(() => CreateProductSchema.parse(input)).toThrow();
    });
  });

  describe('UpdateProductSchema', () => {
    test.each([
      ['partial description update', { PRO_DESCRICAO: 'NOVA DESCRICAO' }],
      ['inactivation via PRO_SITUACAO = I', { PRO_SITUACAO: 'I' }],
      ['cost update', { PRO_PRCCOMPRA: 15.5, PRO_PRCCUSTO: 19.2 }],
    ])('should accept %s', (_, input) => {
      expect(() => UpdateProductSchema.parse(input)).not.toThrow();
    });

    test.each([
      ['PRO_CODIGO change attempt', { PRO_CODIGO: '999' }],
      ['invalid PRO_SITUACAO', { PRO_SITUACAO: 'X' }],
      ['stock field EST_FISICO', { EST_FISICO: 5 }],
    ])('should reject %s', (_, input) => {
      expect(() => UpdateProductSchema.parse(input)).toThrow();
    });
  });

  describe('UpdateProductPricesSchema', () => {
    test.each([
      [
        'single store prices',
        {
          PRECOS: [{ LOJ_CODIGO: 1, PRO_PRECO1: 29.9, PRO_PRECO2: 27.5 }],
        },
      ],
      [
        'multiple stores with promo and tax fields',
        {
          PRECOS: [
            {
              LOJ_CODIGO: 1,
              PRO_PRECO1: 29.9,
              PRO_PRECOP1: 24.9,
              EST_DTINIPROMOCAO: '2026-01-01',
              EST_DTFINPROMOCAO: '2026-01-31',
              PRO_RUA: 'A-01',
            },
            {
              LOJ_CODIGO: 2,
              PRO_PRECO1: 31.9,
              EST_PERCCBS: 8.8,
            },
          ],
        },
      ],
    ])('should accept %s', (_, input) => {
      expect(() => UpdateProductPricesSchema.parse(input)).not.toThrow();
    });

    test.each([
      ['empty PRECOS array', { PRECOS: [] }],
      ['missing LOJ_CODIGO', { PRECOS: [{ PRO_PRECO1: 10 }] }],
      ['negative PRO_PRECO1', { PRECOS: [{ LOJ_CODIGO: 1, PRO_PRECO1: -5 }] }],
      ['forbidden EST_ATUAL', { PRECOS: [{ LOJ_CODIGO: 1, EST_ATUAL: 100 }] }],
      ['forbidden EST_APOIO', { PRECOS: [{ LOJ_CODIGO: 1, EST_APOIO: 50 }] }],
      ['forbidden EST_FISICO', { PRECOS: [{ LOJ_CODIGO: 1, EST_FISICO: 25 }] }],
    ])('should reject %s', (_, input) => {
      expect(() => UpdateProductPricesSchema.parse(input)).toThrow();
    });
  });
});
