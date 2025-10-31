
import { PrismaClient } from '../../db/prisma/client';
import { IUsersRepository } from './interfaces';
import { RegisterRequest, UserResponse } from '@common/shared-types';

export class UsersRepository implements IUsersRepository {
    constructor(private prisma: PrismaClient) { }

    async createUser(data: RegisterRequest): Promise<UserResponse> {
        const user = await this.prisma.user.create({
            data: {
                email: data.email,
                name: data.name,
                password: data.password, // hashed in service
            },
        });
        return {
            id: user.id,
            email: user.email,
            name: user.name,
        };
    }

    async findByEmail(email: string): Promise<UserResponse | null> {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user) return null;
        return { id: user.id, email: user.email, name: user.name };
    }
}
