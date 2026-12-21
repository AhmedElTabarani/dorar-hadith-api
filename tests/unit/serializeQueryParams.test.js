const serializeQueryParams = require('../../utils/serializeQueryParams');

describe('serializeQueryParams', () => {
  test('serializes scalars and arrays', () => {
    expect(serializeQueryParams({ value: 'صلاة', m: [1, 2] })).toBe(
      `${encodeURIComponent('value')}=${encodeURIComponent('صلاة')}&m[]=1&m[]=2`,
    );
  });

  test('skips empty arrays and nullish values without dangling separators', () => {
    expect(
      serializeQueryParams({
        value: 'صلاة',
        m: [],
        page: undefined,
        s: null,
        d: [1, undefined, null, 2],
      }),
    ).toBe(`${encodeURIComponent('value')}=${encodeURIComponent('صلاة')}&d[]=1&d[]=2`);
  });
});
