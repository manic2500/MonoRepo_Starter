import { Request, Response } from 'express';
import { UsersService } from '../users/service'; // DI instance
import { registerRequestSchema } from '@common/shared-types';

// Input schema for registration
/* export const registerRequestSchema = z.object({
    email: z.email(),
    password: z.string().min(6),
    name: z.string().min(1),
});
 */
// authService will be injected manually
let usersService: UsersService;

export const initAuthController = (service: UsersService) => {
    usersService = service;
};

export const register = async (req: Request, res: Response) => {
    try {

        // Validate request using Zod
        const validatedData = registerRequestSchema.parse(req.body);

        const user = await usersService.createUser(req.body);
        res.status(201).json(user);
    } catch (err: any) {
        if (err?.issues) {
            // Zod validation error
            res.status(400).json({ errors: err.issues });
        } else {
            res.status(400).json({ error: err.message });
        }
    }
};
