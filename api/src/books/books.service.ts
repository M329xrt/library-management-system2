import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { BooksQueryDto } from './dto/books-query.dto.js';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}
  async create(dto: CreateBookDto) {
    try { return await this.prisma.book.create({ data: { ...dto, title: dto.title.trim(), author: dto.author.trim(), isbn: dto.isbn.trim(), available: true }, include: { genre: true } }); }
    catch (e) { if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') throw new ConflictException('A book with this ISBN already exists'); if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2003') throw new NotFoundException('The selected genre does not exist'); throw e; }
  }
 
async findAll(query: BooksQueryDto) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;

  const where: Prisma.BookWhereInput = {
    ...(query.genreId ? { genreId: query.genreId } : {}),
    ...(query.search?.trim()
      ? {
          OR: [
            {
              title: {
                contains: query.search.trim(),
                mode: 'insensitive',
              },
            },
            {
              author: {
                contains: query.search.trim(),
                mode: 'insensitive',
              },
            },
          ],
        }
      : {}),
  };

  const [data, total] = await Promise.all([
    this.prisma.book.findMany({
      where,
      include: { genre: true },
      orderBy: { title: 'asc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    this.prisma.book.count({ where }),
  ]);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({ where: { id }, include: { genre: true } });
    if (!book) throw new NotFoundException(`Book ${id} was not found`);
    return book;
  }
  async update(id: number, dto: UpdateBookDto) {
    await this.findOne(id);
    try { return await this.prisma.book.update({ where: { id }, data: dto, include: { genre: true } }); }
    catch (e) { if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') throw new ConflictException('A book with this ISBN already exists'); if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2003') throw new NotFoundException('The selected genre does not exist'); throw e; }
  }
  async remove(id: number) { await this.findOne(id); await this.prisma.book.delete({ where: { id } }); return { message: `Book ${id} deleted successfully` }; }
}
