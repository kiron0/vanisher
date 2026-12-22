const toTimestamp = (value: unknown): number => {
  if (typeof value === "number") return new Date(value).getTime();
  if (typeof value === "string") return new Date(value).getTime();
  if (Object.prototype.toString.call(value) === "[object Date]") {
    return (value as Date).getTime();
  }
  return NaN;
};

export { toTimestamp };
