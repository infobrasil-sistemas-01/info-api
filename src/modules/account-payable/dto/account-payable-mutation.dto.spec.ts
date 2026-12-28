import { CreateAccountPayableSchema } from './create-account-payable.dto';
import { UpdateAccountPayableSchema } from './update-account-payable.dto';

describe('AccountPayable Mutation DTOs', () => {
  describe('CreateAccountPayableSchema', () => {
    const validMinimal = {
      CRE_CODIGO: 200,
      PAG_VALOR: 350.0,
      PAG_DATAVENC: '2026-12-31',
    };

    test.each([
      ['minimal payload', validMinimal],
      [
        'full payload with optional fields',
        {
          ...validMinimal,
          FPG_CODIGO: 5,
          LOJ_CODIGO: 2,
          PAG_DATAMOV: '2026-12-28',
          PAG_DATACOMPETENCIA: '2026-12-28',
          PAG_VALORACRESCIMO: 10,
          PAG_VALORMULTA: 5,
          PAG_VRDESCACRESC: 2,
          PAG_TOTAL: 363,
          PAG_DOCUMENTO: 'FAT-9901',
          PAG_HISTORICO: 'Compra materiais',
        },
      ],
    ])('should accept %s', (_, input) => {
      expect(() => CreateAccountPayableSchema.parse(input)).not.toThrow();
    });

    test.each([
      ['missing CRE_CODIGO', { PAG_VALOR: 100, PAG_DATAVENC: '2026-12-31' }],
      ['negative PAG_VALOR', { ...validMinimal, PAG_VALOR: -5 }],
      ['invalid PAG_DATAVENC', { ...validMinimal, PAG_DATAVENC: '2026/12/31' }],
      ['unknown field', { ...validMinimal, PAG_NUMERO: 1 }],
    ])('should reject %s', (_, input) => {
      expect(() => CreateAccountPayableSchema.parse(input)).toThrow();
    });
  });

  describe('UpdateAccountPayableSchema', () => {
    test.each([
      ['partial value update', { PAG_VALOR: 400, PAG_TOTAL: 400 }],
      ['liquidation update', { PAG_SITUACAO: 'L', PAG_DATAPAG: '2026-12-28' }],
      ['obs update', { PAG_OBS: 'Pago via banco' }],
    ])('should accept %s', (_, input) => {
      expect(() => UpdateAccountPayableSchema.parse(input)).not.toThrow();
    });

    test.each([
      ['invalid PAG_SITUACAO', { PAG_SITUACAO: 'Z' }],
      ['negative PAG_TOTAL', { PAG_TOTAL: -10 }],
      ['unknown field', { PAG_NUMERO: 99 }],
    ])('should reject %s', (_, input) => {
      expect(() => UpdateAccountPayableSchema.parse(input)).toThrow();
    });
  });
});
