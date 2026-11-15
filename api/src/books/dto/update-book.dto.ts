import { IsISBN, IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength, IsDate, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';
export class UpdateBookDto {
  @IsOptional() @IsString() @MinLength(1) @MaxLength(200) title?: string;
  @IsOptional() @IsString() @MinLength(2) @MaxLength(120) author?: string;
  @IsOptional() @IsString() @IsISBN() @MaxLength(17) isbn?: string;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(100000) totalCopies?: number;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) genreId?: number;
  @IsOptional() @Type(() => Date) @IsDate() publishedAt?: Date;
  @IsOptional() @IsBoolean() available?: boolean;
}
