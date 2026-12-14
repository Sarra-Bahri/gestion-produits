import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
@Injectable()
export class CategoriesService {
    private categories = [{ id: 1, name: 'Informatique' },{ id: 2, name: 'Accessoires' },];
    findAll() {
        return this.categories;
    }
    findOne(id: number) {
        const category = this.categories.find((c) => c.id === id);
        if (!category) {
            throw new NotFoundException(`Catégorie ${id} introuvable`);
        }
        return category;
    }
    create(dto: CreateCategoryDto) {
        const newCategory = { id: this.categories.length + 1, name: dto.name };
        this.categories.push(newCategory);
        return newCategory;
    }
}