const isNextJS = (): boolean => {
  const { __NEXT_DATA__, __next_f, next } = window as any;
  return Boolean(__NEXT_DATA__ || __next_f || next?.version || next?.router);
};

const isProduction = (): boolean => {
  try {
    return (process.env as { NODE_ENV?: string }).NODE_ENV === "production";
  } catch {
    return false;
  }
};

export { isNextJS, isProduction };
