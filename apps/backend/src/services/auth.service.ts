import { User } from '@prisma/client';
import { prisma } from '../config/database';
import { AppError } from '../errors/AppError';
import { comparePassword, hashToken } from '../utils/hash';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { UserRepository } from '../repositories/user.repository';
import { config } from '../config/env';

export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async login(email: string, password: string): Promise<{ accessToken: string; refreshToken: string; user: Partial<User> }> {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw AppError.unauthorized('Invalid credentials', 'INVALID_CREDENTIALS');
    }

    if (!user.isActive) {
      throw AppError.unauthorized('Account is inactive', 'ACCOUNT_INACTIVE');
    }

    const isPasswordValid = await comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
      throw AppError.unauthorized('Invalid credentials', 'INVALID_CREDENTIALS');
    }

    // Generate tokens
    const accessToken = generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const refreshTokenId = await this.createRefreshToken(user.id);
    const refreshToken = generateRefreshToken({
      userId: user.id,
      tokenId: refreshTokenId,
    });

    // Return user without password hash
    const { passwordHash, ...userWithoutPassword } = user;

    return {
      accessToken,
      refreshToken,
      user: userWithoutPassword,
    };
  }

  async refresh(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    // Verify refresh token
    const payload = verifyRefreshToken(refreshToken);

    // Check if refresh token exists and is not revoked
    const tokenHash = hashToken(refreshToken);
    const storedToken = await prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });

    if (!storedToken || storedToken.isRevoked) {
      throw AppError.unauthorized('Invalid refresh token', 'INVALID_REFRESH_TOKEN');
    }

    if (new Date() > storedToken.expiresAt) {
      throw AppError.unauthorized('Refresh token expired', 'REFRESH_TOKEN_EXPIRED');
    }

    if (storedToken.userId !== payload.userId) {
      throw AppError.unauthorized('Token mismatch', 'TOKEN_MISMATCH');
    }

    // Revoke old refresh token (rotation)
    await this.revokeRefreshToken(tokenHash);

    // Generate new tokens
    const accessToken = generateAccessToken({
      userId: storedToken.user.id,
      email: storedToken.user.email,
      role: storedToken.user.role,
    });

    const newRefreshTokenId = await this.createRefreshToken(storedToken.user.id);
    const newRefreshToken = generateRefreshToken({
      userId: storedToken.user.id,
      tokenId: newRefreshTokenId,
    });

    return {
      accessToken,
      refreshToken: newRefreshToken,
    };
  }

  async logout(refreshToken: string): Promise<void> {
    const tokenHash = hashToken(refreshToken);
    await this.revokeRefreshToken(tokenHash);
  }

  private async createRefreshToken(userId: string): Promise<string> {
    const expiresAt = new Date();
    const expiresInDays = this.parseExpiresIn(config.jwt.refreshExpiresIn);
    expiresAt.setDate(expiresAt.getDate() + expiresInDays);

    // Generate a unique token ID
    const tokenId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    
    // For storage, we'll use the refresh token that will be generated
    // This is a simplification - in production, you might want a different approach
    const token = generateRefreshToken({ userId, tokenId });
    const tokenHash = hashToken(token);

    await prisma.refreshToken.create({
      data: {
        userId,
        tokenHash,
        expiresAt,
      },
    });

    return tokenId;
  }

  private async revokeRefreshToken(tokenHash: string): Promise<void> {
    await prisma.refreshToken.updateMany({
      where: { tokenHash },
      data: {
        isRevoked: true,
        revokedAt: new Date(),
      },
    });
  }

  private parseExpiresIn(expiresIn: string): number {
    const match = expiresIn.match(/^(\d+)([dhm])$/);
    if (!match) return 7; // default 7 days

    const value = parseInt(match[1], 10);
    const unit = match[2];

    switch (unit) {
      case 'd':
        return value;
      case 'h':
        return value / 24;
      case 'm':
        return value / (24 * 60);
      default:
        return 7;
    }
  }
}
