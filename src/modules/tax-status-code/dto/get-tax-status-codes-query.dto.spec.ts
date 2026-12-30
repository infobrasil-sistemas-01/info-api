import { GetTaxStatusCodesQuerySchema } from './get-tax-status-codes-query.dto';

describe('GetTaxStatusCodesQuerySchema', () => {
  test.each([
    ['empty query (defaults page=1, pageSize=500)', {}, { page: 1, pageSize: 500 }],
    [
      'custom page, pageSize, cicCodigo and search',
      { page: '2', pageSize: '1000', cicCodigo: '1', search: 'TRIBUTACAO' },
      { page: 2, pageSize: 1000, cicCodigo: 1, search: 'TRIBUTACAO' },
    ],
  ])('should accept %s', (_, input, expected) => {
    expect(GetTaxStatusCodesQuerySchema.parse(input)).toEqual(expected);
  });

  test.each([
    ['page < 1', { page: 0 }],
    ['pageSize < 1', { pageSize: 0 }],
    ['pageSize > 2000', { pageSize: 2001 }],
  ])('should reject %s', (_, input) => {
    expect(() => GetTaxStatusCodesQuerySchema.parse(input)).toThrow();
  });
});
