import { IsDate, IsInt, IsISBN, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
import { Type } from 'class-transformer';
export class CreateBookDto {
  @IsString() @MinLength(1) @MaxLength(200)
  title!: string;
  @IsString() @MinLength(2) @MaxLength(120)
  author!: string;
  @IsString() @IsISBN() @MaxLength(17)
  isbn!: string;
  @Type(() => Number) @IsInt() @Min(1) @Max(100000)
  totalCopies!: number;
  @Type(() => Number) @IsInt() @Min(1)
  genreId!: number;
  @IsOptional() @Type(() => Date) @IsDate()
  publishedAt?: Date;
}
