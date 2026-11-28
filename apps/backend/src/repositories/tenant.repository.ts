import { prisma } from '../config/database';
import { Tenant, Prisma } from '@prisma/client';

export class TenantRepository {
  async findById(id: string): Promise<Tenant | null> {
    return prisma.tenant.findUnique({
      where: { id },
    });
  }

  async findBySlug(slug: string): Promise<Tenant | null> {
    return prisma.tenant.findUnique({
      where: { slug },
    });
  }

  async findAll(skip?: number, take?: number): Promise<Tenant[]> {
    return prisma.tenant.findMany({
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        subscription: {
          include: {
            plan: true,
          },
        },
        _count: {
          select: {
            memberships: true,
            projects: true,
          },
        },
      },
    });
  }

  async create(data: Prisma.TenantCreateInput): Promise<Tenant> {
    return prisma.tenant.create({
      data,
    });
  }

  async update(id: string, data: Prisma.TenantUpdateInput): Promise<Tenant> {
    return prisma.tenant.update({
      where: { id },
      data,
    });
  }

  async count(): Promise<number> {
    return prisma.tenant.count();
  }
}
