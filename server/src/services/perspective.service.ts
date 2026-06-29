import { eq, sql } from 'drizzle-orm';
import { db } from '../db';
import { users } from '../db/schema';

export class PerspectiveService {
  static async updateScore(userId: string, contentVector: Record<string, number> | null) {
    if (!contentVector) return;

    // Simple heuristic: viewing content increases perspective score.
    // In a real app, this would compare contentVector against user's historical vector
    // and give more points for higher divergence.
    
    // For now, let's just add a flat score of +5 for interacting with perspective content
    await db.update(users).set({ perspectiveScore: sql`${users.perspectiveScore} + 5` }).where(eq(users.id, userId));
  }
}
