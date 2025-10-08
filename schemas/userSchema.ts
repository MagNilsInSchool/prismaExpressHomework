import { z } from "zod";
import { postGresIdSchema } from "./postgresIdSchema.ts";

export const userInputSchema = z
    .object({
        name: z
            .string()
            .min(2, { message: "Name must contain at least 2 letters" })
            .max(25, { message: "Name must contain at most 25 letters" }),
        email: z.email({ message: "Email must be a valid email." }),
        languages: z
            .array(
                z
                    .string()
                    .min(2, { message: "Name must contain at least 2 letters" })
                    .max(20, { message: "Name must contain at most 20 letters" })
            )
            .min(1, { message: "At least one language is required" })
            .max(10, { message: "At most 10 languages is allowed" }),
        age: z
            .number()
            .min(6, { message: "User must be at least 6 years old" })
            .max(120, { message: "User can at most be 120 years old" }),
    })
    .strict();

export const userUpdateSchema = userInputSchema
    .partial()
    .refine((obj) => Object.keys(obj).length > 0, {
        message: "At least one field must be provided for update",
    })
    .strict();

export const userSchema = userInputSchema.extend(postGresIdSchema.shape);

export type User = z.infer<typeof userSchema>;
export type UserUpdate = z.infer<typeof userUpdateSchema>;
export type UserCreation = z.infer<typeof userInputSchema>;
