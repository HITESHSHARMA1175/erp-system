import { Request, Response } from "express";
import { getUsers, createUser } from "./user.service";

export const getUsersController = async (req: Request, res: Response) => {
  const users = await getUsers();
  res.json(users);
};

export const createUserController = async (req: Request, res: Response) => {
  const user = await createUser(req.body);
  res.json(user);
};