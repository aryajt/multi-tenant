import { UserRole } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: UserRole;
      };
      tenant?: {
        id: string;
        slug: string;
        membershipRole: UserRole;
      };
    }
  }
}

export {};
