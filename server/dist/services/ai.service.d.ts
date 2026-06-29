export declare class AIService {
    static chatWithContent(userId: string, contentId: string, message: string, aiContext: string): Promise<{
        message: string;
        context: string;
    }>;
    static chatWithTwin(userId: string, twinName: string, message: string): Promise<{
        message: string;
    }>;
}
