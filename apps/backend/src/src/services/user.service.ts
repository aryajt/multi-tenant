import { User, UserRole } from '@prisma/client';
import { prisma } from '../config/database';
import { AppError } from '../errors/AppError';
import { hashPassword } from '../utils/hash';
import { UserRepository } from '../repositories/user.repository';

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async createTenantUser(
    tenantId: string,
    data: {
      name: string;
      email: string;
      password: string;
      role?: UserRole;
    }
  ): Promise<User> {
    // Check if user with email already exists
    const existing = await this.userRepository.findByEmail(data.email);
    if (existing) {
      throw AppError.conflict('User with this email already exists', 'EMAIL_EXISTS');
    }

    // Hash password
    const passwordHash = await hashPassword(data.password);

    // Create user and membership in a transaction
    const user = await prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          name: data.name,
          email: data.email,
          passwordHash,
          role: data.role || 'TENANT_USER',
        },
      });

      // Create membership
      await tx.tenantMembership.create({
        data: {
          userId: newUser.id,
          tenantId,
          role: data.role || 'TENANT_USER',
          status: 'ACTIVE',
        },
      });

      return newUser;
    });

    return user;
  }

  async getTenantUsers(tenantId: string): Promise<User[]> {
    return this.userRepository.findTenantUsers(tenantId);
  }

  async updateTenantUser(
    userId: string,
    tenantId: string,
    data: {
      name?: string;
      role?: UserRole;
      isActive?: boolean;
    }
  ): Promise<User> {
    // Verify user is member of tenant
    const membership = await prisma.tenantMembership.findFirst({
      where: {
        userId,
        tenantId,
      },
    });

    if (!membership) {
      throw AppError.notFound('User not found in this tenant', 'USER_NOT_FOUND');
    }

    // Update user and membership
    const user = await prisma.$transaction(async (tx) => {
      const updatedUser = await tx.user.update({
        where: { id: userId },
        data: {
          name: data.name,
          isActive: data.isActive,
        },
      });

      // Update membership role if provided
      if (data.role) {
        await tx.tenantMembership.update({
          where: { id: membership.id },
          data: { role: data.role },
        });
      }

      return updatedUser;
    });

    return user;
  }

  async deleteTenantUser(userId: string, tenantId: string): Promise<void> {
    // Verify user is member of tenant
    const membership = await prisma.tenantMembership.findFirst({
      where: {
        userId,
        tenantId,
      },
    });

    if (!membership) {
      throw AppError.notFound('User not found in this tenant', 'USER_NOT_FOUND');
    }

    // Deactivate membership
    await prisma.tenantMembership.update({
      where: { id: membership.id },
      data: { status: 'INACTIVE' },
    });
  }
}
