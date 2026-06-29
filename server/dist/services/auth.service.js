import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { eq } from 'drizzle-orm';
import { db } from '../db';
import { users, refreshTokens } from '../db/schema';
import { AppError } from '../middleware/errorHandler';
const generateTokens = (userId, role) => {
    const accessToken = jwt.sign({ id: userId, role }, process.env.JWT_SECRET, { expiresIn: 900 } // 15 minutes in seconds
    );
    const refreshToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30); // 30 days
    return { accessToken, refreshToken, expiresAt };
};
export class AuthService {
    static async register(data) {
        const existingEmail = await db.query.users.findFirst({
            where: eq(users.email, data.email),
        });
        if (existingEmail) {
            throw new AppError(400, 'EMAIL_TAKEN', 'Email is already registered');
        }
        const existingUsername = await db.query.users.findFirst({
            where: eq(users.username, data.username),
        });
        if (existingUsername) {
            throw new AppError(400, 'USERNAME_TAKEN', 'Username is already taken');
        }
        const passwordHash = await bcrypt.hash(data.password, 12);
        const [newUser] = await db.insert(users).values({
            username: data.username,
            email: data.email,
            passwordHash,
            displayName: data.displayName || data.username,
        }).returning();
        const { accessToken, refreshToken, expiresAt } = generateTokens(newUser.id, newUser.role);
        await db.insert(refreshTokens).values({
            userId: newUser.id,
            token: refreshToken,
            expiresAt,
        });
        const { passwordHash: _, ...publicUser } = newUser;
        return { user: publicUser, accessToken, refreshToken };
    }
    static async login(data) {
        const user = await db.query.users.findFirst({
            where: eq(users.email, data.email),
        });
        if (!user) {
            throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
        }
        if (user.isBanned) {
            throw new AppError(403, 'USER_BANNED', user.banReason || 'Your account is banned');
        }
        const isValid = await bcrypt.compare(data.password, user.passwordHash);
        if (!isValid) {
            throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
        }
        // Cleanup old tokens
        await db.delete(refreshTokens).where(eq(refreshTokens.userId, user.id));
        const { accessToken, refreshToken, expiresAt } = generateTokens(user.id, user.role);
        await db.insert(refreshTokens).values({
            userId: user.id,
            token: refreshToken,
            expiresAt,
        });
        await db.update(users).set({ lastActiveAt: new Date() }).where(eq(users.id, user.id));
        const { passwordHash: _, ...publicUser } = user;
        return { user: publicUser, accessToken, refreshToken };
    }
    static async logout(userId, token) {
        await db.delete(refreshTokens).where(eq(refreshTokens.token, token));
        return { success: true };
    }
    static async refreshAccessToken(token) {
        const rt = await db.query.refreshTokens.findFirst({
            where: eq(refreshTokens.token, token),
            with: {
                user: true, // Requires relation to be defined, we can just fetch the user separately if not. Let's just find first.
            }
        });
        if (!rt) {
            throw new AppError(401, 'INVALID_TOKEN', 'Invalid refresh token');
        }
        if (new Date() > new Date(rt.expiresAt)) {
            await db.delete(refreshTokens).where(eq(refreshTokens.id, rt.id));
            throw new AppError(401, 'TOKEN_EXPIRED', 'Refresh token expired');
        }
        const user = await db.query.users.findFirst({ where: eq(users.id, rt.userId) });
        if (!user)
            throw new AppError(401, 'USER_NOT_FOUND', 'User not found');
        const accessToken = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: 900 } // 15 minutes in seconds
        );
        return { accessToken };
    }
    static async getMe(userId) {
        const user = await db.query.users.findFirst({
            where: eq(users.id, userId),
        });
        if (!user) {
            throw new AppError(404, 'NOT_FOUND', 'User not found');
        }
        await db.update(users).set({ lastActiveAt: new Date() }).where(eq(users.id, userId));
        const { passwordHash: _, ...publicUser } = user;
        return publicUser;
    }
    static async updateOnboarding(userId, data) {
        const [updated] = await db.update(users)
            .set({
            stylePreferences: data.stylePreferences,
            aiTwinName: data.aiTwinName,
            language: data.language,
            onboardingDone: true,
        })
            .where(eq(users.id, userId))
            .returning();
        const { passwordHash: _, ...publicUser } = updated;
        return publicUser;
    }
}
