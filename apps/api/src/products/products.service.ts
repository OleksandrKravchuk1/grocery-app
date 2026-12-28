import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { GetProductsQueryDto, ProductSort } from './dto/get-products-query.dto';

const SORT_ORDER: Record<ProductSort, Prisma.productsOrderByWithRelationInput> = {
  title_asc: { title: 'asc' },
  price_asc: { price: 'asc' },
  price_desc: { price: 'desc' },
  rating_desc: { rating: 'desc' },
};

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) { }

  async getAllProducts(params: GetProductsQueryDto = {}) {
    const { skip = 0, take = 20, categoryId, search, minPrice, maxPrice, sortBy } = params;

    return this.prisma.products.findMany({
      skip,
      take,
      where: {
        ...(categoryId && { category_id: categoryId }),
        ...(search && {
          title: {
            contains: search,
            mode: 'insensitive',
          },
        }),
        // Undefined bounds are ignored by Prisma.
        price: { gte: minPrice, lte: maxPrice },
      },
      // The id breaks ties, so pages never repeat or skip products.
      orderBy: [sortBy ? SORT_ORDER[sortBy] : { created_at: 'desc' }, { id: 'desc' }],
      include: { media: true },
    });
  }

  async getProductById(id: number) {
    const product = await this.prisma.products.findUnique({
      where: { id },
      include: { media: true },
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  async getAllCategories() {
    return this.prisma.categories.findMany();
  }
}
