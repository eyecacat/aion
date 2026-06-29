import { eq, sql, desc, notInArray, and } from 'drizzle-orm';
import { db } from '../db';
import { content, users, likes, saves } from '../db/schema';
export class FeedService {
    static async getFeed(userId, page = 1, limit = 10, category, lang) {
        const user = await db.query.users.findFirst({ where: eq(users.id, userId) });
        const userLang = lang || user?.language || 'tr';
        // Get recently interacted content to exclude
        const recentLikes = await db.query.likes.findMany({
            where: eq(likes.userId, userId),
            columns: { contentId: true }
        });
        const recentSaves = await db.query.saves.findMany({
            where: eq(saves.userId, userId),
            columns: { contentId: true }
        });
        const excludeIds = [...recentLikes.map(l => l.contentId), ...recentSaves.map(s => s.contentId)];
        let conditions = [];
        conditions.push(eq(content.status, 'approved'));
        if (excludeIds.length > 0) {
            conditions.push(notInArray(content.id, excludeIds));
        }
        if (category) {
            conditions.push(eq(content.category, category));
        }
        if (userLang) {
            conditions.push(eq(content.language, userLang));
        }
        const items = await db.query.content.findMany({
            where: conditions.length > 0 ? and(...conditions) : undefined,
            orderBy: [
                desc(sql `${content.likeCount} * 0.3 + ${content.interactionCount} * 0.5`),
                desc(content.createdAt)
            ],
            limit,
            offset: (page - 1) * limit,
            with: {
                creator: {
                    columns: {
                        id: true,
                        username: true,
                        displayName: true,
                        avatarUrl: true,
                        bio: true,
                        role: true,
                        isVerified: true,
                        perspectiveScore: true,
                        createdAt: true,
                    }
                }
            }
        });
        const enrichedItems = await Promise.all(items.map(async (item) => {
            const isLiked = await db.query.likes.findFirst({
                where: and(eq(likes.userId, userId), eq(likes.contentId, item.id))
            }).then(res => !!res);
            const isSaved = await db.query.saves.findFirst({
                where: and(eq(saves.userId, userId), eq(saves.contentId, item.id))
            }).then(res => !!res);
            // Randomly mark some as perspective content for the feed (40% chance if not matching user preferences)
            const isPerspective = Math.random() > 0.6;
            return {
                ...item,
                isLiked,
                isSaved,
                isPerspective
            };
        }));
        const totalCount = await db.select({ count: sql `count(*)` }).from(content).where(eq(content.status, 'approved'));
        const total = Number(totalCount[0].count);
        return {
            items: enrichedItems,
            nextPage: enrichedItems.length === limit ? page + 1 : null,
            total
        };
    }
    static async getExplore(category, search, lang) {
        let conditions = [eq(content.status, 'approved')];
        if (category)
            conditions.push(eq(content.category, category));
        if (lang)
            conditions.push(eq(content.language, lang));
        if (search)
            conditions.push(sql `${content.title} ILIKE ${`%${search}%`}`);
        const items = await db.query.content.findMany({
            where: and(...conditions),
            orderBy: [desc(content.viewCount)],
            limit: 20,
            with: {
                creator: {
                    columns: {
                        id: true,
                        username: true,
                        displayName: true,
                        avatarUrl: true,
                        bio: true,
                        role: true,
                        isVerified: true,
                        perspectiveScore: true,
                        createdAt: true,
                    }
                }
            }
        });
        return items;
    }
}
