import { Router } from "express";
import {
    createUser,
    deleteUnderAgeUsers,
    deleteUser,
    getFilterUsersByLanguage,
    getUsers,
    updateUser,
} from "../controllers/usersController.ts";

export const usersRoute = Router();
// http://localhost:1338/users/
usersRoute.get("/", getUsers);
// http://localhost:1338/users/
usersRoute.post("/", createUser);
// http://localhost:1338/users/
usersRoute.delete("/", deleteUnderAgeUsers);
// http://localhost:1338/users/:language (language is a string)
usersRoute.get("/:language", getFilterUsersByLanguage);
// http://localhost:1338/users/:id  (id is a number)
usersRoute.put("/:id", updateUser);
// http://localhost:1338/users/:id  (id is a number)
usersRoute.delete("/:id", deleteUser);
