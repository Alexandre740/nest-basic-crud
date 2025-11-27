import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dtos/create-user.dto";
import { UpdateUserDto } from "./dtos/update-user.dto";

@Controller('/users')
export class UserController{
    constructor(
        private readonly userService: UserService,
    ){}

    @Post()
    async create(
        @Body() createUserDto: CreateUserDto,
    ){
        try{
            await this.userService.createUser(createUserDto);

            return{
                success: true,
                message: 'User created Successfully',
            };

        } catch(error){ 
            return{
                success: false,
                message: error.message,
            };
        }
    }

    @Get()
    async findAll(){
        try{
            const data = await this.userService.findAllUsers();

            return {
                success: true,
                data,
                message: 'User Fetched Successfully',
            };
        } catch(error){
            return {
                success: false,
                message: error.message,
            };
        }
    }

    @Get(':id')
    async findOne(@Param('id') id: string){
        try{
            const data = await this.userService.findOneUser(+id);

            return {
                success: true,
                data,
                message: 'User Fetched Successfully',
            };
        } catch(error){
            return {
                success: false,
                message: error.message,
            };
        }
    }

    @Patch(':id')
    async update(
        @Param('id') id: string,
        @Body() updateUserDto: UpdateUserDto,
    ){

        try{
            await this.userService.updateUser(+id, updateUserDto);

            return {
                success: true,
                message: 'User Updated Successfully',
            };
        } catch(error){
            return {
                success: false,
                message: error.message,
            };

        }
    }

    @Delete(':id')
    async remove(@Param('id') id: string){
        try{
            await this.userService.deleteUser(+id);

            return {
                success: true,
                message: 'User deleted successfully',
            };

        } catch(error){
            return {
                success: false,
                message: error.message,
            };
        }


    }

}