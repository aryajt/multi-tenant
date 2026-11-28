import { prisma } from '../config/database';
import { User, Prisma } from '@prisma/client';

export class UserRepository {
  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { id },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async create(data: Prisma.UserCreateInput): Promise<User> {
    return prisma.user.create({
      data,
    });
  }

  async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
    return prisma.user.update({
      where: { id },
      data,
    });
  }

  async findTenantUsers(tenantId: string): Promise<User[]> {
    return prisma.user.findMany({
      where: {
        memberships: {
          some: {
            tenantId,
            status: 'ACTIVE',
          },
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        isActive: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        passwordHash: false,
      },
    }) as Promise<User[]>;
  }
}
