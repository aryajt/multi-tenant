import { Tenant, TenantStatus } from '@prisma/client';
import { prisma } from '../config/database';
import { AppError } from '../errors/AppError';
import { TenantRepository } from '../repositories/tenant.repository';
import { hashPassword } from '../utils/hash';

export class TenantService {
  private tenantRepository: TenantRepository;

  constructor() {
    this.tenantRepository = new TenantRepository();
  }

  async createTenant(name: string, slug: string, email?: string): Promise<Tenant> {
    // Check if slug already exists
    const existing = await this.tenantRepository.findBySlug(slug);
    if (existing) {
      throw AppError.conflict('Tenant slug already exists', 'SLUG_EXISTS');
    }

    // Create tenant with transaction (tenant + admin user + membership + subscription)
    const tenant = await prisma.$transaction(async (tx) => {
      // 1. Create tenant
      const newTenant = await tx.tenant.create({
        data: {
          name,
          slug,
          email,
          status: 'ACTIVE',
        },
      });

      // 2. Create admin user for this tenant
      const defaultPassword = 'Admin@123'; // Default password
      const adminUser = await tx.user.create({
        data: {
          name: `${name} Admin`,
          email: email || `admin@${slug}.local`,
          passwordHash: await hashPassword(defaultPassword),
          role: 'TENANT_ADMIN',
          isActive: true,
        },
      });

      // 3. Create membership (link user to tenant)
      await tx.tenantMembership.create({
        data: {
          userId: adminUser.id,
          tenantId: newTenant.id,
          role: 'TENANT_ADMIN',
          status: 'ACTIVE',
        },
      });

      // 4. Create FREE subscription for new tenant
      const freePlan = await tx.subscriptionPlan.findFirst({
        where: { name: 'FREE' },
      });

      if (freePlan) {
        await tx.subscription.create({
          data: {
            tenantId: newTenant.id,
            planId: freePlan.id,
            status: 'ACTIVE',
          },
        });
      }

      return newTenant;
    });

    return tenant;
  }

  async getTenantById(id: string): Promise<Tenant> {
    const tenant = await this.tenantRepository.findById(id);
    if (!tenant) {
      throw AppError.notFound('Tenant not found', 'TENANT_NOT_FOUND');
    }
    return tenant;
  }

  async getAllTenants(page = 1, limit = 20): Promise<{ tenants: Tenant[]; total: number; page: number; totalPages: number }> {
    const skip = (page - 1) * limit;
    const [tenants, total] = await Promise.all([
      this.tenantRepository.findAll(skip, limit),
      this.tenantRepository.count(),
    ]);

    return {
      tenants,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async updateTenant(id: string, data: { name?: string; slug?: string; email?: string }): Promise<Tenant> {
    const tenant = await this.getTenantById(id);

    if (data.slug && data.slug !== tenant.slug) {
      const existing = await this.tenantRepository.findBySlug(data.slug);
      if (existing) {
        throw AppError.conflict('Tenant slug already exists', 'SLUG_EXISTS');
      }
    }

    return this.tenantRepository.update(id, data);
  }

  async updateTenantStatus(id: string, status: TenantStatus): Promise<Tenant> {
    await this.getTenantById(id);
    return this.tenantRepository.update(id, { status });
  }

  async getTenantDashboard(tenantId: string): Promise<{
    tenant: Tenant;
    stats: {
      totalUsers: number;
      totalProjects: number;
      activeSubscription: boolean;
    };
  }> {
    const tenant = await this.getTenantById(tenantId);

    const [totalUsers, totalProjects, subscription] = await Promise.all([
      prisma.tenantMembership.count({
        where: { tenantId, status: 'ACTIVE' },
      }),
      prisma.tenantProject.count({
        where: { tenantId },
      }),
      prisma.subscription.findUnique({
        where: { tenantId },
      }),
    ]);

    return {
      tenant,
      stats: {
        totalUsers,
        totalProjects,
        activeSubscription: subscription?.status === 'ACTIVE' || subscription?.status === 'TRIALING',
      },
    };
  }
}
