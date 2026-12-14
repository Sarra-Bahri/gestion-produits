import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
@ApiTags('categories')
@Controller('categories')
export class CategoriesController {
    constructor(private readonly service: CategoriesService) {}
    @Get()
    findAll() {
        return this.service.findAll();
    }
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findOne(+id);
    }
    @Post()
    create(@Body() dto: CreateCategoryDto) {
        return this.service.create(dto);
    }
}