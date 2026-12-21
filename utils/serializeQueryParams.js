module.exports = (params) =>
  Object.entries(params)
    .flatMap(([key, value]) => {
      if (value === undefined || value === null) return [];
      if (Array.isArray(value)) {
        return value
          .filter((v) => v !== undefined && v !== null)
          .map((v) => `${encodeURIComponent(key)}[]=${encodeURIComponent(v)}`);
      }
      return [`${encodeURIComponent(key)}=${encodeURIComponent(value)}`];
    })
    .join('&');
