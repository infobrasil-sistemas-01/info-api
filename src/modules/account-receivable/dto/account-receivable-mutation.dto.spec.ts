import { CreateAccountReceivableSchema } from './create-account-receivable.dto';
import { UpdateAccountReceivableSchema } from './update-account-receivable.dto';

describe('AccountReceivable Mutation DTOs', () => {
  describe('CreateAccountReceivableSchema', () => {
    const validMinimal = {
      REC_DOC: 'NF-1020/1',
      CLI_CODIGO: 1001,
      REC_DATAVENC: '2026-12-31',
      REC_VALOR: 150.5,
    };

    test.each([
      ['minimal payload', validMinimal],
      [
        'full payload with optional fields',
        {
          ...validMinimal,
          FPG_CODIGO: 3,
          LOJ_CODIGO: 2,
          REC_DATALANC: '2026-12-28',
          REC_VALORORIG: 150.5,
          REC_DATAVENCORIG: '2026-12-31',
          REC_OBSERVACOES: 'Parcela 1/2',
          REC_ANTECIPADO: 'N',
        },
      ],
    ])('should accept %s', (_, input) => {
      expect(() => CreateAccountReceivableSchema.parse(input)).not.toThrow();
    });

    test.each([
      ['missing REC_DOC', { CLI_CODIGO: 1, REC_DATAVENC: '2026-12-31', REC_VALOR: 10 }],
      ['missing CLI_CODIGO', { REC_DOC: 'DOC-1', REC_DATAVENC: '2026-12-31', REC_VALOR: 10 }],
      ['invalid REC_DATAVENC', { ...validMinimal, REC_DATAVENC: '31/12/2026' }],
      ['negative REC_VALOR', { ...validMinimal, REC_VALOR: -10 }],
      ['unknown field', { ...validMinimal, UNKNOWN_COL: 1 }],
    ])('should reject %s', (_, input) => {
      expect(() => CreateAccountReceivableSchema.parse(input)).toThrow();
    });
  });

  describe('UpdateAccountReceivableSchema', () => {
    test.each([
      ['partial value update', { REC_VALOR: 200 }],
      ['liquidation update', { REC_SITUACAO: 'L', REC_DATAPAG: '2026-12-28', REC_VALORPAGO: 150.5 }],
      ['observations update', { REC_OBSERVACOES: 'Atualizado' }],
    ])('should accept %s', (_, input) => {
      expect(() => UpdateAccountReceivableSchema.parse(input)).not.toThrow();
    });

    test.each([
      ['invalid REC_SITUACAO', { REC_SITUACAO: 'X' }],
      ['negative REC_VALORPAGO', { REC_VALORPAGO: -1 }],
      ['unknown field', { REC_NUMERO: 999 }],
    ])('should reject %s', (_, input) => {
      expect(() => UpdateAccountReceivableSchema.parse(input)).toThrow();
    });
  });
});
