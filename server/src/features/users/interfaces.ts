import { RegisterRequest, UserResponse } from '@common/shared-types';

export interface IUsersRepository {
    createUser(data: RegisterRequest): Promise<UserResponse>;
    findByEmail(email: string): Promise<UserResponse | null>;
}

export interface IUsersService {
    createUser(data: RegisterRequest): Promise<UserResponse>;
}
