import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { CreateUserDto } from '../dtos/create-user.dto';
import { PartialUpdateUserDto } from '../dtos/partial-update.dto';
import { UsersService } from '../services/users.service';
import { UpdateUserDTO } from '../dtos/update-user.dto';

@Controller('users')
export class UsersController {

    
    constructor(private readonly service: UsersService) { }

    @Get()
    findAll() {
        return this.service.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findOne(Number(id));
    }

    @Post()
    create(@Body() dto: CreateUserDto) {
        return this.service.create(dto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateUserDTO) {
        return this.service.update(Number(id), dto);
    }

    @Patch(':id')
    partialUpdate(@Param('id') id: string, @Body() dto: PartialUpdateUserDto) {
        return this.service.partialUpdate(Number(id), dto);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.service.delete(Number(id));
    }

}



// private users: User[] = [];
    // private currentid = 1;

    // @Get()
    // findAll() {
    //     // user: mapea todos los ususarios para c/varibale user para de tipo user a json    
    //     return this.users.map(user =>
    //         UserMapper.toResponse(user))
    // }

    // @Get(':id')
    // findONE(@Param('id') id: string) {
    //     // users es [] es un arreglo any, c/elemento es any y no tiene .id 
    //     const user = this.users.find(u => u.id === Number(id))
    //     if (!user) return { error: 'User not Found' };
    //     return UserMapper.toResponse(user);
    // }

    // @Post()
    // create(@Body() dto: CreateUserDto) {
    //     const entity = UserMapper.toEntity(this.currentid++, dto);
    //     this.users.push(entity);
    //     return UserMapper.toResponse(entity);
    // }

    // //busca usuario del id, primero valida
    // @Patch(':id')
    // PartialUpdate(@Param('id') id: string, @Body() dto: PartialUpdateUserDto) {
    //     const user = this.users.find(u => u.id === Number(id));

    //     if (!user) return { error: 'User not Found' };
    //     if (dto.name !== undefined) user.name = dto.name;
    //     if (dto.email !== undefined) user.email = dto.email;
    //     return UserMapper.toResponse(user);
    // }

    //  @Delete(':id')
    //     remove(@Param('id') id: string) {
    //         const exists = this.users.some(p => p.id === Number(id));
    //         if (!exists) return { error: 'Product not Found' };

    //         this.users = this.users.filter(p => p.id === Number(id));
    //         return { message: 'Delete successfully' };
    //     }