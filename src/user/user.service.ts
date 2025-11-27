import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { Repository } from "typeorm";
import { CreateUserDto } from "./dtos/create-user.dto";
import { UpdateUserDto } from "./dtos/update-user.dto";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ){}

    async createUser(createUserDto: CreateUserDto): Promise<User>{
        const userData = await this.userRepository.create(
            createUserDto,
        );

        return this.userRepository.save(userData);
    }

    async updateUser(id: number, updateUserDto: UpdateUserDto): Promise<User>{
        const existingUser = await this.findOneUser(id);

        const userData = this.userRepository.merge(
            existingUser,
            updateUserDto,
        );

        return await this.userRepository.save(userData);
    }

    async deleteUser(id: number): Promise<User>{
        const existingUser = await this.userRepository.findOneByOrFail({ id });

        return await this.userRepository.remove(existingUser);
    }

    async findOneUser(id: number): Promise<User>{
        const userData = await this.userRepository.findOneByOrFail({ id })

        return userData;
    }

    async findAllUsers(): Promise<User[]>{
        return await this.userRepository.find();
    }

}