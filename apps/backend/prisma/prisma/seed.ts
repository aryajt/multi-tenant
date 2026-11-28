import { PrismaClient, BillingInterval } from '@prisma/client';
import { hashPassword } from '../src/utils/hash';
import { config } from '../src/config/env';
import { FEATURES } from '../src/constants/features';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create Super Admin
  console.log('Creating Super Admin...');
  const superAdmin = await prisma.user.upsert({
    where: { email: config.superAdmin.email },
    update: {},
    create: {
      name: 'Super Admin',
      email: config.superAdmin.email,
      passwordHash: await hashPassword(config.superAdmin.password),
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  });
  console.log(`✅ Super Admin created: ${superAdmin.email}`);

  // Create Features
  console.log('Creating Features...');
  for (const feature of FEATURES) {
    await prisma.feature.upsert({
      where: { key: feature.key },
      update: {},
      create: {
        key: feature.key,
        name: feature.name,
        description: feature.description,
        isActive: true,
      },
    });
  }
  console.log(`✅ Created ${FEATURES.length} features`);

  // Get all features for plan configuration
  const allFeatures = await prisma.feature.findMany();

  // Create Subscription Plans
  console.log('Creating Subscription Plans...');

  // FREE Plan
  const freePlan = await prisma.subscriptionPlan.upsert({
    where: { id: 'free-plan' },
    update: {},
    create: {
      id: 'free-plan',
      name: 'Free',
      description: 'Basic features for getting started',
      price: 0,
      billingInterval: BillingInterval.MONTHLY,
      isActive: true,
    },
  });

  // Configure FREE plan features
  const freeFeatureKeys = ['DASHBOARD', 'PROJECTS', 'CUSTOMERS'];
  for (const feature of allFeatures) {
    await prisma.planFeature.upsert({
      where: {
        planId_featureId: {
          planId: freePlan.id,
          featureId: feature.id,
        },
      },
      update: {},
      create: {
        planId: freePlan.id,
        featureId: feature.id,
        enabled: freeFeatureKeys.includes(feature.key),
      },
    });
  }
  console.log('✅ Created FREE plan');

  // PRO Plan
  const proPlan = await prisma.subscriptionPlan.upsert({
    where: { id: 'pro-plan' },
    update: {},
    create: {
      id: 'pro-plan',
      name: 'Pro',
      description: 'Advanced features for growing teams',
      price: 49.99,
      billingInterval: BillingInterval.MONTHLY,
      isActive: true,
    },
  });

  // Configure PRO plan features (all except TEAM_MANAGEMENT)
  const proFeatureKeys = ['DASHBOARD', 'PROJECTS', 'CUSTOMERS', 'REPORTS', 'ANALYTICS'];
  for (const feature of allFeatures) {
    await prisma.planFeature.upsert({
      where: {
        planId_featureId: {
          planId: proPlan.id,
          featureId: feature.id,
        },
      },
      update: {},
      create: {
        planId: proPlan.id,
        featureId: feature.id,
        enabled: proFeatureKeys.includes(feature.key),
      },
    });
  }
  console.log('✅ Created PRO plan');

  // ENTERPRISE Plan
  const enterprisePlan = await prisma.subscriptionPlan.upsert({
    where: { id: 'enterprise-plan' },
    update: {},
    create: {
      id: 'enterprise-plan',
      name: 'Enterprise',
      description: 'All features with premium support',
      price: 199.99,
      billingInterval: BillingInterval.MONTHLY,
      isActive: true,
    },
  });

  // Configure ENTERPRISE plan features (all features enabled)
  for (const feature of allFeatures) {
    await prisma.planFeature.upsert({
      where: {
        planId_featureId: {
          planId: enterprisePlan.id,
          featureId: feature.id,
        },
      },
      update: {},
      create: {
        planId: enterprisePlan.id,
        featureId: feature.id,
        enabled: true,
      },
    });
  }
  console.log('✅ Created ENTERPRISE plan');

  // Create Tenant A: Acme Corporation
  console.log('Creating Tenant A: Acme Corporation...');
  const tenantAcme = await prisma.tenant.upsert({
    where: { slug: 'acme' },
    update: {},
    create: {
      name: 'Acme Corporation',
      slug: 'acme',
      status: 'ACTIVE',
    },
  });

  // Create Acme admin user
  const acmeAdmin = await prisma.user.upsert({
    where: { email: 'admin@acme.test' },
    update: {},
    create: {
      name: 'Acme Admin',
      email: 'admin@acme.test',
      passwordHash: await hashPassword('Admin123!'),
      role: 'TENANT_ADMIN',
      isActive: true,
    },
  });

  // Create Acme admin membership
  await prisma.tenantMembership.upsert({
    where: {
      userId_tenantId: {
        userId: acmeAdmin.id,
        tenantId: tenantAcme.id,
      },
    },
    update: {},
    create: {
      userId: acmeAdmin.id,
      tenantId: tenantAcme.id,
      role: 'TENANT_ADMIN',
      status: 'ACTIVE',
    },
  });

  // Create Acme regular user
  const acmeUser = await prisma.user.upsert({
    where: { email: 'user@acme.test' },
    update: {},
    create: {
      name: 'Acme User',
      email: 'user@acme.test',
      passwordHash: await hashPassword('User123!'),
      role: 'TENANT_USER',
      isActive: true,
    },
  });

  // Create Acme user membership
  await prisma.tenantMembership.upsert({
    where: {
      userId_tenantId: {
        userId: acmeUser.id,
        tenantId: tenantAcme.id,
      },
    },
    update: {},
    create: {
      userId: acmeUser.id,
      tenantId: tenantAcme.id,
      role: 'TENANT_USER',
      status: 'ACTIVE',
    },
  });

  // Create Acme subscription (FREE plan)
  await prisma.subscription.upsert({
    where: { tenantId: tenantAcme.id },
    update: {},
    create: {
      tenantId: tenantAcme.id,
      planId: freePlan.id,
      status: 'ACTIVE',
      startDate: new Date(),
    },
  });

  // Create sample projects for Acme
  await prisma.tenantProject.create({
    data: {
      tenantId: tenantAcme.id,
      name: 'Website Redesign',
      description: 'Complete overhaul of company website',
      createdById: acmeAdmin.id,
    },
  });

  await prisma.tenantProject.create({
    data: {
      tenantId: tenantAcme.id,
      name: 'Mobile App Development',
      description: 'iOS and Android mobile application',
      createdById: acmeUser.id,
    },
  });

  console.log('✅ Created Tenant A: Acme Corporation with 2 users and 2 projects');

  // Create Tenant B: Beta Solutions
  console.log('Creating Tenant B: Beta Solutions...');
  const tenantBeta = await prisma.tenant.upsert({
    where: { slug: 'beta' },
    update: {},
    create: {
      name: 'Beta Solutions',
      slug: 'beta',
      status: 'ACTIVE',
    },
  });

  // Create Beta admin user
  const betaAdmin = await prisma.user.upsert({
    where: { email: 'admin@beta.test' },
    update: {},
    create: {
      name: 'Beta Admin',
      email: 'admin@beta.test',
      passwordHash: await hashPassword('Admin123!'),
      role: 'TENANT_ADMIN',
      isActive: true,
    },
  });

  // Create Beta admin membership
  await prisma.tenantMembership.upsert({
    where: {
      userId_tenantId: {
        userId: betaAdmin.id,
        tenantId: tenantBeta.id,
      },
    },
    update: {},
    create: {
      userId: betaAdmin.id,
      tenantId: tenantBeta.id,
      role: 'TENANT_ADMIN',
      status: 'ACTIVE',
    },
  });

  // Create Beta regular user
  const betaUser = await prisma.user.upsert({
    where: { email: 'user@beta.test' },
    update: {},
    create: {
      name: 'Beta User',
      email: 'user@beta.test',
      passwordHash: await hashPassword('User123!'),
      role: 'TENANT_USER',
      isActive: true,
    },
  });

  // Create Beta user membership
  await prisma.tenantMembership.upsert({
    where: {
      userId_tenantId: {
        userId: betaUser.id,
        tenantId: tenantBeta.id,
      },
    },
    update: {},
    create: {
      userId: betaUser.id,
      tenantId: tenantBeta.id,
      role: 'TENANT_USER',
      status: 'ACTIVE',
    },
  });

  // Create Beta subscription (PRO plan)
  await prisma.subscription.upsert({
    where: { tenantId: tenantBeta.id },
    update: {},
    create: {
      tenantId: tenantBeta.id,
      planId: proPlan.id,
      status: 'ACTIVE',
      startDate: new Date(),
    },
  });

  // Create sample projects for Beta
  await prisma.tenantProject.create({
    data: {
      tenantId: tenantBeta.id,
      name: 'CRM Integration',
      description: 'Integrate with Salesforce CRM',
      createdById: betaAdmin.id,
    },
  });

  await prisma.tenantProject.create({
    data: {
      tenantId: tenantBeta.id,
      name: 'API Development',
      description: 'Build RESTful API for partners',
      createdById: betaUser.id,
    },
  });

  console.log('✅ Created Tenant B: Beta Solutions with 2 users and 2 projects');

  console.log('\n🎉 Database seed completed successfully!\n');
  console.log('=== Seed Summary ===');
  console.log(`Super Admin: ${superAdmin.email} / ${config.superAdmin.password}`);
  console.log(`\nTenant A (Acme Corporation - FREE plan):`);
  console.log(`  Admin: admin@acme.test / Admin123!`);
  console.log(`  User: user@acme.test / User123!`);
  console.log(`\nTenant B (Beta Solutions - PRO plan):`);
  console.log(`  Admin: admin@beta.test / Admin123!`);
  console.log(`  User: user@beta.test / User123!`);
  console.log('\n====================\n');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
