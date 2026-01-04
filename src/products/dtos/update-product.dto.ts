import {
    IsNotEmpty,
    IsString,
    MinLength,
    MaxLength,
    IsNumber,
    Min,
} from 'class-validator';

export class UpdateProductDTO {
    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    @MaxLength(100)
    name: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(5)
    description: string;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    price: number;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    stock: number;

}

    //     name: string;
    //     description: string;
    //     price: number;
    //     stock: number;