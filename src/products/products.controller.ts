import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
@ApiTags('products')
@Controller('products')
export class ProductsController {
    constructor(private readonly service: ProductsService) {}
    @Get()
    findAll() {
        return this.service.findAll();
    }
    @Get('category/:categoryId')
    findByCategory(@Param('categoryId') categoryId: string) {
        return this.service.findByCategory(+categoryId);
    }
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findOne(+id);
    }
    @Post()
    create(@Body() dto: CreateProductDto) {
        return this.service.create(dto);
    }
}