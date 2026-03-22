import { prisma } from "../../config/db";

export const getUsers = async () => {
  return await prisma.user.findMany();
};

export const createUser = async (data: any) => {
  return await prisma.user.create({
    data
  });
};