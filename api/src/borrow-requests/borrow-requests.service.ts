import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { calculateFine } from './fine-calculator.js';

const FINE_RATE_PER_DAY = 10;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) throw new NotFoundException('Book not found');

    return this.prisma.borrowRequest.create({
      data: { userId, bookId: dto.bookId },
      include: { book: true, user: true },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { book: true, user: true },
      orderBy: { requestedAt: 'desc' },
    });
  }

  async updateStatus(id: number, status: BorrowStatus) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) throw new NotFoundException('Borrow request not found');

    if (status === BorrowStatus.RETURNED && request.status !== BorrowStatus.BORROWED) {
      throw new BadRequestException('Only borrowed books can be marked as returned');
    }

    if (status === BorrowStatus.BORROWED && request.status !== BorrowStatus.APPROVED) {
      throw new BadRequestException('Only approved requests can be marked as borrowed');
    }

    if (status === BorrowStatus.APPROVED && request.status !== BorrowStatus.PENDING) {
      throw new BadRequestException('Only pending requests can be approved');
    }

    if (status === BorrowStatus.REJECTED && request.status !== BorrowStatus.PENDING) {
      throw new BadRequestException('Only pending requests can be rejected');
    }

    const returnDate = new Date();
    const returnedAt = status === BorrowStatus.RETURNED
      ? returnDate
      : request.returnedAt;

    const fineAmount =
      status === BorrowStatus.RETURNED && request.dueDate
        ? calculateFine(request.dueDate, returnDate, FINE_RATE_PER_DAY)
        : Number(request.fineAmount);

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status, fineAmount, returnedAt },
      include: { book: true, user: true },
    });
  }
}
