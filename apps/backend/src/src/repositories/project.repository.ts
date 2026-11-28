import { prisma } from '../config/database';
import { TenantProject, Prisma } from '@prisma/client';

export class ProjectRepository {
  async findById(id: string, tenantId: string): Promise<TenantProject | null> {
    return prisma.tenantProject.findFirst({
      where: {
        id,
        tenantId,
      },
    });
  }

  async findAll(tenantId: string, skip?: number, take?: number): Promise<TenantProject[]> {
    return prisma.tenantProject.findMany({
      where: { tenantId },
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async create(data: Prisma.TenantProjectCreateInput): Promise<TenantProject> {
    return prisma.tenantProject.create({
      data,
    });
  }

  async update(id: string, tenantId: string, data: Prisma.TenantProjectUpdateInput): Promise<TenantProject> {
    return prisma.tenantProject.update({
      where: {
        id,
      },
      data: {
        ...data,
        tenant: {
          connect: { id: tenantId },
        },
      },
    });
  }

  async delete(id: string, _tenantId: string): Promise<TenantProject> {
    return prisma.tenantProject.delete({
      where: {
        id,
      },
    });
  }

  async count(tenantId: string): Promise<number> {
    return prisma.tenantProject.count({
      where: { tenantId },
    });
  }
}
