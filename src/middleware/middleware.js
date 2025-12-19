export const ServerLogger = (req, res, next) => {
  console.log(`[${eq.method}] ${req.path} - ${req.url}`);
  next();
};
