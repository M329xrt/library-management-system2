import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateGenreDto } from './dto/create-genre.dto.js';
import { UpdateGenreDto } from './dto/update-genre.dto.js';

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}
  async create(dto: CreateGenreDto) {
    try { return await this.prisma.genre.create({ data: { name: dto.name.trim() } }); }
    catch (e) { if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') throw new ConflictException('A genre with this name already exists'); throw e; }
  }
  findAll() { return this.prisma.genre.findMany({ include: { _count: { select: { books: true } } }, orderBy: { name: 'asc' } }); }
  async findOne(id: number) {
    const genre = await this.prisma.genre.findUnique({ where: { id }, include: { books: true } });
    if (!genre) throw new NotFoundException(`Genre ${id} was not found`);
    return genre;
  }
  async update(id: number, dto: UpdateGenreDto) {
    await this.findOne(id);
    try { return await this.prisma.genre.update({ where: { id }, data: { ...(dto.name !== undefined ? { name: dto.name.trim() } : {}) } }); }
    catch (e) { if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') throw new ConflictException('A genre with this name already exists'); throw e; }
  }
  async remove(id: number) {
    await this.findOne(id);
    const books = await this.prisma.book.count({ where: { genreId: id } });
    if (books > 0) throw new ConflictException('Cannot delete a genre that still has books. Move or delete its books first.');
    await this.prisma.genre.delete({ where: { id } });
    return { message: `Genre ${id} deleted successfully` };
  }
}
