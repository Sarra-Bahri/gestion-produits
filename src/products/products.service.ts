import { Injectable, NotFoundException } from '@nestjs/common';
import { CategoriesService } from '../categories/categories.service';
import { CreateProductDto } from './dto/create-product.dto';
@Injectable()
export class ProductsService {
    private products = [
        { id: 1, name: 'Laptop', price: 2500, categoryId: 1 },
        { id: 2, name: 'Souris', price: 40, categoryId: 2 },
    ];
    constructor(private readonly categoriesService: CategoriesService) {}
    findAll() {
        return this.products;
    }
    findOne(id: number) {
        const product = this.products.find((p) => p.id === id);
        if (!product) {
            throw new NotFoundException(`Produit ${id} introuvable`);
        }
        return product;
    }
    findByCategory(categoryId: number) {
        this.categoriesService.findOne(categoryId);
        return this.products.filter((p) => p.categoryId === categoryId);
    }
    create(dto: CreateProductDto) {
        this.categoriesService.findOne(dto.categoryId);
        const newProduct = {
            id: this.products.length + 1,
            name: dto.name,
            price: dto.price,
            categoryId: dto.categoryId,
        };
        this.products.push(newProduct);
        return newProduct;
    }
}