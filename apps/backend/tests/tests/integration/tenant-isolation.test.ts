import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import supertest from 'supertest';
import app from '../../src/app';
import { prisma } from '../../src/config/database';
import { hashPassword } from '../../src/utils/hash';

const request = supertest(app);

describe('Tenant Isolation Integration Tests', () => {
  let tenantA: any;
  let tenantB: any;
  let userA: any;
  let userB: any;
  let projectA: any;
  let projectB: any;
  let tokenA: string;
  let tokenB: string;

  beforeAll(async () => {
    // Create two tenants
    tenantA = await prisma.tenant.create({
      data: {
        name: 'Test Tenant A',
        slug: 'test-tenant-a',
        status: 'ACTIVE',
      },
    });

    tenantB = await prisma.tenant.create({
      data: {
        name: 'Test Tenant B',
        slug: 'test-tenant-b',
        status: 'ACTIVE',
      },
    });

    // Create subscription plan
    const plan = await prisma.subscriptionPlan.create({
      data: {
        name: 'Test Plan',
        price: 0,
        billingInterval: 'MONTHLY',
        isActive: true,
      },
    });

    // Create features
    const projectsFeature = await prisma.feature.upsert({
      where: { key: 'PROJECTS' },
      create: {
        key: 'PROJECTS',
        name: 'Projects',
        isActive: true,
      },
      update: {},
    });

    // Link feature to plan
    await prisma.planFeature.create({
      data: {
        planId: plan.id,
        featureId: projectsFeature.id,
        enabled: true,
      },
    });

    // Create subscriptions
    await prisma.subscription.create({
      data: {
        tenantId: tenantA.id,
        planId: plan.id,
        status: 'ACTIVE',
      },
    });

    await prisma.subscription.create({
      data: {
        tenantId: tenantB.id,
        planId: plan.id,
        status: 'ACTIVE',
      },
    });

    // Create users
    userA = await prisma.user.create({
      data: {
        name: 'User A',
        email: 'usera@test.com',
        passwordHash: await hashPassword('Password123!'),
        role: 'TENANT_USER',
      },
    });

    userB = await prisma.user.create({
      data: {
        name: 'User B',
        email: 'userb@test.com',
        passwordHash: await hashPassword('Password123!'),
        role: 'TENANT_USER',
      },
    });

    // Create memberships
    await prisma.tenantMembership.create({
      data: {
        userId: userA.id,
        tenantId: tenantA.id,
        role: 'TENANT_USER',
        status: 'ACTIVE',
      },
    });

    await prisma.tenantMembership.create({
      data: {
        userId: userB.id,
        tenantId: tenantB.id,
        role: 'TENANT_USER',
        status: 'ACTIVE',
      },
    });

    // Create projects
    projectA = await prisma.tenantProject.create({
      data: {
        name: 'Project A',
        tenantId: tenantA.id,
        createdById: userA.id,
      },
    });

    projectB = await prisma.tenantProject.create({
      data: {
        name: 'Project B',
        tenantId: tenantB.id,
        createdById: userB.id,
      },
    });

    // Login users
    const loginA = await request.post('/api/v1/auth/login').send({
      email: 'usera@test.com',
      password: 'Password123!',
    });
    tokenA = loginA.body.data.accessToken;

    const loginB = await request.post('/api/v1/auth/login').send({
      email: 'userb@test.com',
      password: 'Password123!',
    });
    tokenB = loginB.body.data.accessToken;
  });

  afterAll(async () => {
    // Cleanup
    await prisma.tenantProject.deleteMany({
      where: {
        OR: [{ tenantId: tenantA.id }, { tenantId: tenantB.id }],
      },
    });
    await prisma.refreshToken.deleteMany({
      where: {
        OR: [{ userId: userA.id }, { userId: userB.id }],
      },
    });
    await prisma.subscription.deleteMany({
      where: {
        OR: [{ tenantId: tenantA.id }, { tenantId: tenantB.id }],
      },
    });
    await prisma.tenantMembership.deleteMany({
      where: {
        OR: [{ tenantId: tenantA.id }, { tenantId: tenantB.id }],
      },
    });
    await prisma.user.deleteMany({
      where: {
        OR: [{ id: userA.id }, { id: userB.id }],
      },
    });
    await prisma.tenant.deleteMany({
      where: {
        OR: [{ id: tenantA.id }, { id: tenantB.id }],
      },
    });
  });

  describe('Tenant A can access its own projects', () => {
    it('should get own projects', async () => {
      const response = await request
        .get('/api/v1/tenant/projects')
        .set('Authorization', `Bearer ${tokenA}`)
        .set('X-Tenant-ID', tenantA.id);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.projects).toHaveLength(1);
      expect(response.body.data.projects[0].name).toBe('Project A');
    });

    it('should get specific project', async () => {
      const response = await request
        .get(`/api/v1/tenant/projects/${projectA.id}`)
        .set('Authorization', `Bearer ${tokenA}`)
        .set('X-Tenant-ID', tenantA.id);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe('Project A');
    });
  });

  describe('Tenant A cannot access Tenant B projects', () => {
    it('should not see Tenant B projects in list', async () => {
      const response = await request
        .get('/api/v1/tenant/projects')
        .set('Authorization', `Bearer ${tokenA}`)
        .set('X-Tenant-ID', tenantA.id);

      expect(response.status).toBe(200);
      const projectNames = response.body.data.projects.map((p: any) => p.name);
      expect(projectNames).not.toContain('Project B');
    });

    it('should not access Tenant B project by ID', async () => {
      const response = await request
        .get(`/api/v1/tenant/projects/${projectB.id}`)
        .set('Authorization', `Bearer ${tokenA}`)
        .set('X-Tenant-ID', tenantA.id);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });

    it('should not update Tenant B project', async () => {
      const response = await request
        .patch(`/api/v1/tenant/projects/${projectB.id}`)
        .set('Authorization', `Bearer ${tokenA}`)
        .set('X-Tenant-ID', tenantA.id)
        .send({ name: 'Hacked Project' });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });

    it('should not delete Tenant B project', async () => {
      const response = await request
        .delete(`/api/v1/tenant/projects/${projectB.id}`)
        .set('Authorization', `Bearer ${tokenA}`)
        .set('X-Tenant-ID', tenantA.id);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('Cannot access tenant without membership', () => {
    it('should fail when User A tries to access Tenant B with wrong tenant ID', async () => {
      const response = await request
        .get('/api/v1/tenant/projects')
        .set('Authorization', `Bearer ${tokenA}`)
        .set('X-Tenant-ID', tenantB.id);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('NO_TENANT_MEMBERSHIP');
    });
  });

  describe('Tenant B can access its own projects', () => {
    it('should get own projects', async () => {
      const response = await request
        .get('/api/v1/tenant/projects')
        .set('Authorization', `Bearer ${tokenB}`)
        .set('X-Tenant-ID', tenantB.id);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.projects).toHaveLength(1);
      expect(response.body.data.projects[0].name).toBe('Project B');
    });
  });
});
