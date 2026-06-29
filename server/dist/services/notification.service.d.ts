export declare class NotificationService {
    static create(userId: string, type: string, titleTr: string, titleEn: string, bodyTr?: string, bodyEn?: string, payload?: any): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        type: string;
        titleTr: string | null;
        titleEn: string | null;
        bodyTr: string | null;
        bodyEn: string | null;
        payload: unknown;
        isRead: boolean | null;
    }>;
    static getForUser(userId: string, limit?: number): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        type: string;
        titleTr: string | null;
        titleEn: string | null;
        bodyTr: string | null;
        bodyEn: string | null;
        payload: unknown;
        isRead: boolean | null;
    }[]>;
    static markRead(userId: string, notifId: string): Promise<{
        success: boolean;
    }>;
    static markAllRead(userId: string): Promise<{
        success: boolean;
    }>;
}
