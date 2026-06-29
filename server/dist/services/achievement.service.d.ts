export declare class AchievementService {
    static checkAndAward(userId: string): Promise<{
        id: string;
        key: string;
        nameTr: string;
        nameEn: string;
        descriptionTr: string | null;
        descriptionEn: string | null;
        icon: string | null;
        condition: unknown;
        points: number | null;
        rarity: string | null;
    }[]>;
    static getUserAchievements(userId: string): Promise<{
        id: string;
        earnedAt: Date;
        achievement: {
            id: string;
            key: string;
            nameTr: string;
            nameEn: string;
            descriptionTr: string | null;
            descriptionEn: string | null;
            icon: string | null;
            condition: unknown;
            points: number | null;
            rarity: string | null;
        };
    }[]>;
}
