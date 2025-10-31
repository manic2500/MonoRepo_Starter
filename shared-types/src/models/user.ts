export interface User {
    id: string;
    name: string;
    email: string;
}

import { z } from 'zod';

// Input schema for registration
export const registerRequestSchema = z.object({
    email: z.email(),
    password: z.string().min(6),
    name: z.string().min(1),
});

// Output schema for user
export const userResponseSchema = z.object({
    id: z.string(),
    email: z.email(),
    name: z.string(),
});

// TypeScript types inferred from schemas
export type RegisterRequest = z.infer<typeof registerRequestSchema>;
export type UserResponse = z.infer<typeof userResponseSchema>;
/* 
export interface RegisterRequest {
    email: string;
    password: string;
    name: string;
}

export interface UserResponse {
    id: string;
    email: string;
    name: string;
}
 */