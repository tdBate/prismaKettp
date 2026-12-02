import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCakeDto } from './dto/create-cake.dto.js';
import { UpdateCakeDto } from './dto/update-cake.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CakesService {
  constructor(private readonly db: PrismaService) { }

  create(createCakeDto: CreateCakeDto) {
    return this.db.cake.create({ data: createCakeDto });
  }

  findAll() {
    return `This action returns all cakes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cake`;
  }

  async update(id: number, updateCakeDto: UpdateCakeDto) {
    try {
      return await this.db.cake.update(
        {
          data: updateCakeDto,
          where: { id }
        }
      )
    } catch { throw new NotFoundException() }
  }

  remove(id: number) {
    return `This action removes a #${id} cake`;
  }
}
