import { PrismaClient } from "@prisma/client";
import type { Request, Response } from "express";
import { CustomError, handleError } from "../utils/responses/handleErrorResponse.ts";
import { sendSuccessResponse } from "../utils/responses/handleSuccessResponse.ts";
import { userInputSchema, type UserUpdate, userUpdateSchema } from "../schemas/userSchema.ts";
import { postGresIdSchema } from "../schemas/postgresIdSchema.ts";

const prisma = new PrismaClient();

export const getUsers = async (_req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany({ orderBy: { id: "asc" } });
        if (users.length === 0) throw new CustomError("No users in the database", 404);
        sendSuccessResponse(res, "Sucessfully fetched users from database.", users);
    } catch (error) {
        handleError(error, res);
    }
};

export const getFilterUsersByLanguage = async (req: Request, res: Response) => {
    try {
        const { language } = req.params;
        const languageNormalized = language.trim().toLowerCase();
        if (languageNormalized.length < 2 || languageNormalized.length > 20) {
            throw new CustomError("Language must be between 2 and 20 letters", 400);
        }

        const users = await prisma.user.findMany({
            where: { languages: { has: languageNormalized } },
            orderBy: { id: "asc" },
        });
        if (users.length === 0)
            throw new CustomError(`No user speaks ${languageNormalized}. Is that even a language?`, 404);
        sendSuccessResponse(res, "Sucessfully fetched users from database.", users);
    } catch (error) {
        handleError(error, res);
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const validated = userInputSchema.safeParse(req.body);
        if (!validated.success) throw validated.error;
        const { name, email, languages, age } = validated.data;

        const newUser = await prisma.user.create({
            data: { name, email, languages: languages.map((language) => language.trim().toLowerCase()), age },
        });
        sendSuccessResponse(res, "Sucessfully created new user.", newUser);
    } catch (error) {
        handleError(error, res);
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const validId = postGresIdSchema.safeParse(req.params);
        if (!validId.success) throw validId.error;

        const validated = userUpdateSchema.safeParse(req.body);
        if (!validated.success) throw validated.error;

        const { email, name, languages, age } = validated.data;

        const dataToUpdate: UserUpdate = {};
        if (name !== undefined) dataToUpdate.name = name.trim();
        if (email !== undefined) dataToUpdate.email = email.toLowerCase().trim();
        if (languages !== undefined) dataToUpdate.languages = languages.map((l) => l.trim().toLowerCase());
        if (age !== undefined) dataToUpdate.age = age;

        // const existing = await prisma.user.findUnique({ where: { id:validId.data.id } });
        // if (!existing) throw new CustomError(`User with id ${validId.data.id} not found`, 404);

        const updatedUser = await prisma.user.update({
            where: { id: validId.data.id },
            data: dataToUpdate,
        });
        sendSuccessResponse(res, "Sucessfully updated user.", updatedUser);
    } catch (error) {
        handleError(error, res);
    }
};
export const deleteUser = async (req: Request, res: Response) => {
    try {
        const validId = postGresIdSchema.safeParse(req.params);
        if (!validId.success) throw validId.error;

        const deletedUser = await prisma.user.delete({
            where: { id: validId.data.id },
        });
        sendSuccessResponse(res, "Sucessfully deleted user.", deletedUser);
    } catch (error) {
        handleError(error, res);
    }
};

export const deleteUnderAgeUsers = async (_req: Request, res: Response) => {
    try {
        const deletedMinorUsers = await prisma.user.deleteMany({
            where: { age: { lt: 18 } },
        });
        if (deletedMinorUsers.count === 0) throw new CustomError("No users within the delete criteria.", 404);
        sendSuccessResponse(res, "Sucessfully deleted all users under the age of 18.", {
            users_deleted: deletedMinorUsers.count,
        });
    } catch (error) {
        handleError(error, res);
    }
};
