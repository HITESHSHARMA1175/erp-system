export const tenantMiddleware = (req: any, res: any, next: any) => {
  const orgId = req.headers["x-org-id"];

  if (!orgId) {
    return res.status(400).json({ message: "Organization ID required" });
  }

  req.orgId = orgId;
  next();
};