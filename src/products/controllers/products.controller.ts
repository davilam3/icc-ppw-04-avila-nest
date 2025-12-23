import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { UserMapper } from 'src/users/mappers/user.mapper';
import { CreateProductDto } from '../dtos/create-product.dto';
import { PartialUpdateProductsDto } from '../dtos/partial-update.dto';
import { Product } from '../entities/product.entity';
import { ProductMapper } from '../mappers/product.mapper';
import { ProductsService } from '../services/products.service';
import { UpdateProductDTO } from '../dtos/update-product.dto';

@Controller('products')
export class ProductsController {

     constructor(private readonly service: ProductsService) {}

    @Get()
    findAll() {
        return this.service.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findOne(Number(id));
    }

    @Post()
    create(@Body() dto: CreateProductDto) {
        return this.service.create(dto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateProductDTO) {
        return this.service.update(Number(id), dto);
    }

    @Patch(':id')
    partialUpdate(
        @Param('id') id: string,
        @Body() dto: PartialUpdateProductsDto
    ) {
        return this.service.partialUpdate(Number(id), dto);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.service.delete(Number(id));
    }


}


   // private products: Product[] = [];
    // private currentid = 1;

    // @Get()
    // findAll() {
    //     // user: mapea todos los ususarios para c/varibale user para de tipo user a json    
    //     return this.products.map(product =>
    //         ProductMapper.toResponse(product))
    // }

    // @Get(':id')
    // findONE(@Param('id') id: string) {
    //     // users es [] es un arreglo any, c/elemento es any y no tiene .id 
    //     const product = this.products.find(u => u.id === Number(id))
    //     if (!product) return { error: 'User not Found' };
    //     return UserMapper.toResponse(product);
    // }

    // @Post()
    // create(@Body() dto: CreateProductDto) {
    //     const entity = ProductMapper.toEntity(this.currentid++, dto);
    //     this.products.push(entity);
    //     return UserMapper.toResponse(entity);
    // }

    // //busca usuario del id, primero valida
    // @Patch(':id')
    // PartialUpdate(@Param('id') id: string, @Body() dto: PartialUpdateProductsDto) {
    //     const product = this.products.find(p => p.id === Number(id));

    //     if (!product) return { error: 'Product not Found' };
    //     if (dto.name !== undefined) product.name = dto.name;
    //     if (dto.email !== undefined) product.email = dto.email;
    //     return UserMapper.toResponse(product);
    // }

    // @Delete(':id')
    // remove(@Param('id') id: string) {
    //     const exists = this.products.some(p => p.id === Number(id));
    //     if (!exists) return { error: 'Product not Found' };

    //     this.products = this.products.filter(p => p.id === Number(id));
    //     return { message: 'Delete successfully' };
    // }
