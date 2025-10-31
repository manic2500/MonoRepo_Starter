import { IUsersService, IUsersRepository } from './interfaces';
import { RegisterRequest, UserResponse } from '@common/shared-types';
import bcrypt from 'bcrypt';

export class UsersService implements IUsersService {
    constructor(private usersRepository: IUsersRepository) { }

    async createUser(data: RegisterRequest): Promise<UserResponse> {
        // check if email exists
        const existingUser = await this.usersRepository.findByEmail(data.email);
        if (existingUser) {
            throw new Error('Email already registered');
        }

        // hash password
        const hashedPassword = await bcrypt.hash(data.password, 10);

        // create user
        return this.usersRepository.createUser({ ...data, password: hashedPassword });
    }
}
