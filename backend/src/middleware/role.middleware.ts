export const roleMiddleware = (role: string) => {
  return (req: any, res: any, next: any) => {
    console.log("Role:", role);
    next();
  };
};