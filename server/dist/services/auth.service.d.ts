export declare class AuthService {
    static register(data: any): Promise<{
        user: {
            id: string;
            username: string;
            email: string;
            displayName: string | null;
            avatarUrl: string | null;
            bio: string | null;
            role: "user" | "creator" | "admin" | "moderator";
            aiTwinName: string | null;
            stylePreferences: unknown;
            perspectiveScore: number | null;
            totalInteractions: number | null;
            language: string | null;
            isVerified: boolean | null;
            isBanned: boolean | null;
            banReason: string | null;
            banUntil: Date | null;
            onboardingDone: boolean | null;
            createdAt: Date;
            lastActiveAt: Date | null;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    static login(data: any): Promise<{
        user: {
            id: string;
            username: string;
            email: string;
            displayName: string | null;
            avatarUrl: string | null;
            bio: string | null;
            role: "user" | "creator" | "admin" | "moderator";
            aiTwinName: string | null;
            stylePreferences: unknown;
            perspectiveScore: number | null;
            totalInteractions: number | null;
            language: string | null;
            isVerified: boolean | null;
            isBanned: boolean | null;
            banReason: string | null;
            banUntil: Date | null;
            onboardingDone: boolean | null;
            createdAt: Date;
            lastActiveAt: Date | null;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    static logout(userId: string, token: string): Promise<{
        success: boolean;
    }>;
    static refreshAccessToken(token: string): Promise<{
        accessToken: string;
    }>;
    static getMe(userId: string): Promise<{
        id: string;
        username: string;
        email: string;
        displayName: string | null;
        avatarUrl: string | null;
        bio: string | null;
        role: "user" | "creator" | "admin" | "moderator";
        aiTwinName: string | null;
        stylePreferences: unknown;
        perspectiveScore: number | null;
        totalInteractions: number | null;
        language: string | null;
        isVerified: boolean | null;
        isBanned: boolean | null;
        banReason: string | null;
        banUntil: Date | null;
        onboardingDone: boolean | null;
        createdAt: Date;
        lastActiveAt: Date | null;
    }>;
    static updateOnboarding(userId: string, data: any): Promise<{
        id: string;
        username: string;
        email: string;
        displayName: string | null;
        avatarUrl: string | null;
        bio: string | null;
        role: "user" | "creator" | "admin" | "moderator";
        aiTwinName: string | null;
        stylePreferences: unknown;
        perspectiveScore: number | null;
        totalInteractions: number | null;
        language: string | null;
        isVerified: boolean | null;
        isBanned: boolean | null;
        banReason: string | null;
        banUntil: Date | null;
        onboardingDone: boolean | null;
        createdAt: Date;
        lastActiveAt: Date | null;
    }>;
}
