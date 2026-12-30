import { GetCostCentersQuerySchema } from './get-cost-centers-query.dto';

describe('GetCostCentersQuerySchema', () => {
  test.each([
    ['empty query (defaults page=1, pageSize=100)', {}, { page: 1, pageSize: 100 }],
    [
      'valid search and situation',
      { page: '2', pageSize: '50', search: 'IMPOSTOS', situation: 'A' },
      { page: 2, pageSize: 50, search: 'IMPOSTOS', situation: 'A' },
    ],
  ])('should accept %s', (_, input, expected) => {
    expect(GetCostCentersQuerySchema.parse(input)).toEqual(expected);
  });

  test.each([
    ['page < 1', { page: 0 }],
    ['pageSize < 1', { pageSize: 0 }],
    ['search < 3 chars', { search: 'ab' }],
    ['invalid situation', { situation: 'X' }],
  ])('should reject %s', (_, input) => {
    expect(() => GetCostCentersQuerySchema.parse(input)).toThrow();
  });
});
