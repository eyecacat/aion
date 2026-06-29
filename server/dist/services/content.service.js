import { eq, and, sql } from 'drizzle-orm';
import { db } from '../db';
import { content, likes, saves, contentReports, users } from '../db/schema';
import { AppError } from '../middleware/errorHandler';
export class ContentService {
    static async create(creatorId, data) {
        const [newContent] = await db.insert(content).values({
            creatorId,
            title: data.title,
            description: data.description,
            videoUrl: data.videoUrl,
            thumbnailUrl: data.thumbnailUrl || null,
            category: data.category,
            aiContext: data.aiContext || 'general',
            isLiveInteractive: data.isLiveInteractive,
            status: 'pending',
            language: data.language || 'tr',
            tags: data.tags || [],
        }).returning();
        return newContent;
    }
    static async getById(id, userId) {
        const item = await db.query.content.findFirst({
            where: eq(content.id, id),
            with: {
                creator: true,
            }
        });
        if (!item) {
            throw new AppError(404, 'NOT_FOUND', 'Content not found');
        }
        if (item.status !== 'approved') {
            if (!userId)
                throw new AppError(403, 'FORBIDDEN', 'Content is not approved');
            const user = await db.query.users.findFirst({ where: eq(users.id, userId) });
            if (item.creatorId !== userId && user?.role !== 'admin' && user?.role !== 'moderator') {
                throw new AppError(403, 'FORBIDDEN', 'Content is not approved');
            }
        }
        let isLiked = false;
        let isSaved = false;
        if (userId) {
            const like = await db.query.likes.findFirst({
                where: and(eq(likes.userId, userId), eq(likes.contentId, id)),
            });
            isLiked = !!like;
            const save = await db.query.saves.findFirst({
                where: and(eq(saves.userId, userId), eq(saves.contentId, id)),
            });
            isSaved = !!save;
        }
        return { ...item, isLiked, isSaved };
    }
    static async update(id, userId, data) {
        const item = await db.query.content.findFirst({ where: eq(content.id, id) });
        if (!item)
            throw new AppError(404, 'NOT_FOUND', 'Content not found');
        if (item.creatorId !== userId)
            throw new AppError(403, 'FORBIDDEN', 'Only creator can edit');
        const [updated] = await db.update(content)
            .set({
            title: data.title,
            description: data.description,
            category: data.category,
        })
            .where(eq(content.id, id))
            .returning();
        return updated;
    }
    static async remove(id, userId, role) {
        const item = await db.query.content.findFirst({ where: eq(content.id, id) });
        if (!item)
            throw new AppError(404, 'NOT_FOUND', 'Content not found');
        if (item.creatorId !== userId && role !== 'admin' && role !== 'moderator') {
            throw new AppError(403, 'FORBIDDEN', 'Not authorized');
        }
        await db.update(content).set({ status: 'hidden' }).where(eq(content.id, id));
        return { success: true };
    }
    static async toggleLike(userId, contentId) {
        const existing = await db.query.likes.findFirst({
            where: and(eq(likes.userId, userId), eq(likes.contentId, contentId)),
        });
        if (existing) {
            await db.delete(likes).where(eq(likes.id, existing.id));
            await db.update(content).set({ likeCount: sql `${content.likeCount} - 1` }).where(eq(content.id, contentId));
            return { liked: false };
        }
        else {
            await db.insert(likes).values({ userId, contentId });
            await db.update(content).set({ likeCount: sql `${content.likeCount} + 1` }).where(eq(content.id, contentId));
            return { liked: true };
        }
    }
    static async toggleSave(userId, contentId) {
        const existing = await db.query.saves.findFirst({
            where: and(eq(saves.userId, userId), eq(saves.contentId, contentId)),
        });
        if (existing) {
            await db.delete(saves).where(eq(saves.id, existing.id));
            await db.update(content).set({ saveCount: sql `${content.saveCount} - 1` }).where(eq(content.id, contentId));
            return { saved: false };
        }
        else {
            await db.insert(saves).values({ userId, contentId });
            await db.update(content).set({ saveCount: sql `${content.saveCount} + 1` }).where(eq(content.id, contentId));
            return { saved: true };
        }
    }
    static async recordView(userId, contentId) {
        await db.update(content).set({ viewCount: sql `${content.viewCount} + 1` }).where(eq(content.id, contentId));
        return { success: true };
    }
    static async getByCreator(creatorId) {
        return db.query.content.findMany({
            where: and(eq(content.creatorId, creatorId), eq(content.status, 'approved')),
            orderBy: (content, { desc }) => [desc(content.createdAt)],
        });
    }
    static async report(reporterId, contentId, reason) {
        const [report] = await db.insert(contentReports).values({
            reporterId,
            contentId,
            reason,
            status: 'pending',
        }).returning();
        return report;
    }
}
