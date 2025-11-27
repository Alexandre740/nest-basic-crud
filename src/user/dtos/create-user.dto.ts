import { IsEmail, IsNotEmpty, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

export class CreateUserDto {

    @IsString({message: 'Name cannot be empty'})
    name: string;

    @IsString()
    @MaxLength(12)
    @MinLength(3)
    @IsNotEmpty()
    password: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;
}