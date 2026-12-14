import { ApiProperty } from '@nestjs/swagger';
export class CreateCategoryDto {
    @ApiProperty({ example: 'Informatique' })
    name!: string;
}