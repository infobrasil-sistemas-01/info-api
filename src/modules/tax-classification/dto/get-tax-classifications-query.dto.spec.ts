import { GetTaxClassificationsQuerySchema } from './get-tax-classifications-query.dto';

describe('GetTaxClassificationsQuerySchema', () => {
  test.each([
    ['empty query (defaults page=1, pageSize=500)', {}, { page: 1, pageSize: 500 }],
    [
      'custom page, pageSize, cicCodigo and search',
      { page: '2', pageSize: '1000', cicCodigo: '5', search: 'ISENCAO' },
      { page: 2, pageSize: 1000, cicCodigo: 5, search: 'ISENCAO' },
    ],
  ])('should accept %s', (_, input, expected) => {
    expect(GetTaxClassificationsQuerySchema.parse(input)).toEqual(expected);
  });

  test.each([
    ['page < 1', { page: 0 }],
    ['pageSize < 1', { pageSize: 0 }],
    ['pageSize > 2000', { pageSize: 2001 }],
  ])('should reject %s', (_, input) => {
    expect(() => GetTaxClassificationsQuerySchema.parse(input)).toThrow();
  });
});
