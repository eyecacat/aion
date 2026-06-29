import { eq, sql } from 'drizzle-orm';
import { db } from '../db';
import { users, achievements, userAchievements, content } from '../db/schema';
import { NotificationService } from './notification.service';
export class AchievementService {
    static async checkAndAward(userId) {
        const user = await db.query.users.findFirst({ where: eq(users.id, userId) });
        if (!user)
            return [];
        const allAchievements = await db.query.achievements.findMany();
        const earned = await db.query.userAchievements.findMany({ where: eq(userAchievements.userId, userId) });
        const earnedIds = new Set(earned.map(ea => ea.achievementId));
        const newlyEarned = [];
        // Check conditions
        for (const achievement of allAchievements) {
            if (earnedIds.has(achievement.id))
                continue;
            let meetsCondition = false;
            const condition = achievement.condition;
            switch (condition.type) {
                case 'interactions':
                    meetsCondition = (user.totalInteractions ?? 0) >= condition.threshold;
                    break;
                case 'perspective':
                    // rough proxy
                    meetsCondition = (user.perspectiveScore ?? 0) >= (condition.threshold * 5);
                    break;
                case 'uploads':
                    const uploadCountRes = await db.select({ count: sql `count(*)` }).from(content).where(eq(content.creatorId, userId));
                    meetsCondition = Number(uploadCountRes[0].count) >= condition.threshold;
                    break;
                // other conditions can be added
            }
            if (meetsCondition) {
                await db.insert(userAchievements).values({ userId, achievementId: achievement.id });
                newlyEarned.push(achievement);
                // notify user
                await NotificationService.create(userId, 'achievement', 'Yeni Başarı!', 'New Achievement!', achievement.nameTr, achievement.nameEn, { achievement });
            }
        }
        return newlyEarned;
    }
    static async getUserAchievements(userId) {
        const earned = await db.query.userAchievements.findMany({
            where: eq(userAchievements.userId, userId),
            with: {
                achievement: true // Requires correct relation setup, let's just use manual join or trust Drizzle relations if they were defined.
                // Given we didn't define relations in schema, we might need a join
            }
        });
        // Fallback if relations not configured in schema:
        if (!earned.length)
            return [];
        // We'll join manually since we used basic schema without relations blocks
        const results = await db.select({
            id: userAchievements.id,
            earnedAt: userAchievements.earnedAt,
            achievement: achievements
        })
            .from(userAchievements)
            .innerJoin(achievements, eq(userAchievements.achievementId, achievements.id))
            .where(eq(userAchievements.userId, userId));
        return results;
    }
}
