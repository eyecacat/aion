import { eq, desc } from 'drizzle-orm';
import { db } from '../db';
import { notifications } from '../db/schema';

export class NotificationService {
  static async create(
    userId: string,
    type: string,
    titleTr: string,
    titleEn: string,
    bodyTr?: string,
    bodyEn?: string,
    payload?: any
  ) {
    const [notif] = await db.insert(notifications).values({
      userId,
      type,
      titleTr,
      titleEn,
      bodyTr,
      bodyEn,
      payload: payload || {},
    }).returning();
    return notif;
  }

  static async getForUser(userId: string, limit: number = 20) {
    return db.query.notifications.findMany({
      where: eq(notifications.userId, userId),
      orderBy: [desc(notifications.createdAt)],
      limit,
    });
  }

  static async markRead(userId: string, notifId: string) {
    await db.update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.id, notifId));
    return { success: true };
  }

  static async markAllRead(userId: string) {
    await db.update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.userId, userId));
    return { success: true };
  }
}
