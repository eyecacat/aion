import { pgTable, uuid, varchar, text, boolean, integer, bigint, timestamp, jsonb, pgEnum, uniqueIndex, index, } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
// ─── Enums ──────────────────────────────────────────────────────────
export const userRoleEnum = pgEnum('user_role', [
    'user',
    'creator',
    'admin',
    'moderator',
]);
export const contentStatusEnum = pgEnum('content_status', [
    'pending',
    'approved',
    'rejected',
    'hidden',
]);
export const reportStatusEnum = pgEnum('report_status', [
    'pending',
    'reviewed',
    'actioned',
    'dismissed',
]);
// ─── Users ──────────────────────────────────────────────────────────
export const users = pgTable('users', {
    id: uuid('id').primaryKey().defaultRandom(),
    username: varchar('username', { length: 50 }).notNull().unique(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    displayName: varchar('display_name', { length: 100 }),
    avatarUrl: text('avatar_url'),
    bio: text('bio'),
    role: userRoleEnum('role').notNull().default('user'),
    aiTwinName: varchar('ai_twin_name', { length: 50 }),
    stylePreferences: jsonb('style_preferences'),
    perspectiveScore: integer('perspective_score').default(0),
    totalInteractions: integer('total_interactions').default(0),
    language: varchar('language', { length: 10 }).default('tr'),
    isVerified: boolean('is_verified').default(false),
    isBanned: boolean('is_banned').default(false),
    banReason: text('ban_reason'),
    banUntil: timestamp('ban_until'),
    onboardingDone: boolean('onboarding_done').default(false),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    lastActiveAt: timestamp('last_active_at').defaultNow(),
}, (table) => ({
    emailIdx: index('users_email_idx').on(table.email),
    usernameIdx: index('users_username_idx').on(table.username),
}));
// ─── Refresh Tokens ─────────────────────────────────────────────────
export const refreshTokens = pgTable('refresh_tokens', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    token: text('token').notNull().unique(),
    expiresAt: timestamp('expires_at').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
    userIdIdx: index('refresh_tokens_user_id_idx').on(table.userId),
}));
// ─── Content ────────────────────────────────────────────────────────
export const content = pgTable('content', {
    id: uuid('id').primaryKey().defaultRandom(),
    creatorId: uuid('creator_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    title: varchar('title', { length: 200 }).notNull(),
    description: text('description'),
    videoUrl: text('video_url'),
    thumbnailUrl: text('thumbnail_url'),
    durationSeconds: integer('duration_seconds'),
    category: varchar('category', { length: 50 }),
    aiContext: varchar('ai_context', { length: 100 }),
    isLiveInteractive: boolean('is_live_interactive').default(true),
    status: contentStatusEnum('status').notNull().default('pending'),
    approvedBy: uuid('approved_by').references(() => users.id),
    approvedAt: timestamp('approved_at'),
    rejectionReason: text('rejection_reason'),
    viewCount: bigint('view_count', { mode: 'number' }).default(0),
    likeCount: bigint('like_count', { mode: 'number' }).default(0),
    saveCount: bigint('save_count', { mode: 'number' }).default(0),
    interactionCount: bigint('interaction_count', { mode: 'number' }).default(0),
    language: varchar('language', { length: 10 }).default('tr'),
    tags: jsonb('tags'),
    perspectiveVector: jsonb('perspective_vector'),
    aiModerationScore: integer('ai_moderation_score'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
    creatorIdx: index('content_creator_idx').on(table.creatorId),
    statusIdx: index('content_status_idx').on(table.status),
    categoryIdx: index('content_category_idx').on(table.category),
}));
// ─── Likes ──────────────────────────────────────────────────────────
export const likes = pgTable('likes', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    contentId: uuid('content_id')
        .notNull()
        .references(() => content.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
    userContentIdx: uniqueIndex('likes_user_content_idx').on(table.userId, table.contentId),
}));
// ─── Saves ──────────────────────────────────────────────────────────
export const saves = pgTable('saves', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    contentId: uuid('content_id')
        .notNull()
        .references(() => content.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
    userContentIdx: uniqueIndex('saves_user_content_idx').on(table.userId, table.contentId),
}));
// ─── Interactions ───────────────────────────────────────────────────
export const interactions = pgTable('interactions', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    contentId: uuid('content_id')
        .notNull()
        .references(() => content.id, { onDelete: 'cascade' }),
    messages: jsonb('messages'),
    duration: integer('duration'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
// ─── Twin Sessions ──────────────────────────────────────────────────
export const twinSessions = pgTable('twin_sessions', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    messages: jsonb('messages'),
    sessionStart: timestamp('session_start').defaultNow(),
    sessionEnd: timestamp('session_end'),
});
// ─── Achievements ───────────────────────────────────────────────────
export const achievements = pgTable('achievements', {
    id: uuid('id').primaryKey().defaultRandom(),
    key: varchar('key', { length: 50 }).notNull().unique(),
    nameTr: varchar('name_tr', { length: 100 }).notNull(),
    nameEn: varchar('name_en', { length: 100 }).notNull(),
    descriptionTr: text('description_tr'),
    descriptionEn: text('description_en'),
    icon: varchar('icon', { length: 50 }),
    condition: jsonb('condition'),
    points: integer('points').default(0),
    rarity: varchar('rarity', { length: 20 }),
});
// ─── User Achievements ─────────────────────────────────────────────
export const userAchievements = pgTable('user_achievements', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    achievementId: uuid('achievement_id')
        .notNull()
        .references(() => achievements.id),
    earnedAt: timestamp('earned_at').defaultNow().notNull(),
}, (table) => ({
    userAchievementIdx: uniqueIndex('user_achievements_idx').on(table.userId, table.achievementId),
}));
// ─── Connections ────────────────────────────────────────────────────
export const connections = pgTable('connections', {
    id: uuid('id').primaryKey().defaultRandom(),
    userAId: uuid('user_a_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    userBId: uuid('user_b_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    sharedContentId: uuid('shared_content_id').references(() => content.id),
    strength: integer('strength').default(1),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
// ─── Content Reports ────────────────────────────────────────────────
export const contentReports = pgTable('content_reports', {
    id: uuid('id').primaryKey().defaultRandom(),
    reporterId: uuid('reporter_id')
        .notNull()
        .references(() => users.id),
    contentId: uuid('content_id')
        .notNull()
        .references(() => content.id),
    reason: text('reason').notNull(),
    status: reportStatusEnum('status').notNull().default('pending'),
    reviewedBy: uuid('reviewed_by').references(() => users.id),
    reviewedAt: timestamp('reviewed_at'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
// ─── Admin Actions ──────────────────────────────────────────────────
export const adminActions = pgTable('admin_actions', {
    id: uuid('id').primaryKey().defaultRandom(),
    adminId: uuid('admin_id')
        .notNull()
        .references(() => users.id),
    action: varchar('action', { length: 100 }).notNull(),
    targetType: varchar('target_type', { length: 50 }),
    targetId: uuid('target_id'),
    reason: text('reason'),
    metadata: jsonb('metadata'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
// ─── Notifications ──────────────────────────────────────────────────
export const notifications = pgTable('notifications', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    type: varchar('type', { length: 50 }).notNull(),
    titleTr: varchar('title_tr', { length: 200 }),
    titleEn: varchar('title_en', { length: 200 }),
    bodyTr: text('body_tr'),
    bodyEn: text('body_en'),
    payload: jsonb('payload'),
    isRead: boolean('is_read').default(false),
    createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
    userIdIdx: index('notifications_user_id_idx').on(table.userId),
}));
// ─── Relations ──────────────────────────────────────────────────────
export const usersRelations = relations(users, ({ many }) => ({
    refreshTokens: many(refreshTokens),
    content: many(content),
    likes: many(likes),
    saves: many(saves),
    notifications: many(notifications),
    userAchievements: many(userAchievements),
}));
export const refreshTokensRelations = relations(refreshTokens, ({ one }) => ({
    user: one(users, {
        fields: [refreshTokens.userId],
        references: [users.id],
    }),
}));
export const contentRelations = relations(content, ({ one, many }) => ({
    creator: one(users, {
        fields: [content.creatorId],
        references: [users.id],
    }),
    likes: many(likes),
    saves: many(saves),
}));
export const likesRelations = relations(likes, ({ one }) => ({
    user: one(users, {
        fields: [likes.userId],
        references: [users.id],
    }),
    content: one(content, {
        fields: [likes.contentId],
        references: [content.id],
    }),
}));
export const savesRelations = relations(saves, ({ one }) => ({
    user: one(users, {
        fields: [saves.userId],
        references: [users.id],
    }),
    content: one(content, {
        fields: [saves.contentId],
        references: [content.id],
    }),
}));
export const userAchievementsRelations = relations(userAchievements, ({ one }) => ({
    user: one(users, {
        fields: [userAchievements.userId],
        references: [users.id],
    }),
    achievement: one(achievements, {
        fields: [userAchievements.achievementId],
        references: [achievements.id],
    }),
}));
export const achievementsRelations = relations(achievements, ({ many }) => ({
    userAchievements: many(userAchievements),
}));
export const notificationsRelations = relations(notifications, ({ one }) => ({
    user: one(users, {
        fields: [notifications.userId],
        references: [users.id],
    }),
}));
