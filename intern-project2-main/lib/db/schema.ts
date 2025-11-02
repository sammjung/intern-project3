import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core"
import { relations } from "drizzle-orm"

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  sessionId: text("session_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const challenges = pgTable("challenges", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  repoUrl: text("repo_url").notNull(),
  description: text("description").notNull(),
  instructions: text("instructions").notNull(),
  timeLimitToStart: integer("time_limit_to_start").notNull().default(72),
  timeLimitToComplete: integer("time_limit_to_complete").notNull().default(48),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const candidates = pgTable("candidates", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  token: text("token").notNull().unique(),
  challengeId: integer("challenge_id")
    .notNull()
    .references(() => challenges.id, { onDelete: "cascade" }),
  notifiedAt: timestamp("notified_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  startedAt: timestamp("started_at"),
  completionDeadline: timestamp("completion_deadline"),
  finishedAt: timestamp("finished_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const usersRelations = relations(users, ({ many }) => ({
  challenges: many(challenges),
}))

export const challengesRelations = relations(challenges, ({ many, one }) => ({
  candidates: many(candidates),
  user: one(users, {
    fields: [challenges.userId],
    references: [users.id],
  }),
}))

export const candidatesRelations = relations(candidates, ({ one }) => ({
  challenge: one(challenges, {
    fields: [candidates.challengeId],
    references: [challenges.id],
  }),
}))

export type User = typeof users.$inferSelect
export type Challenge = typeof challenges.$inferSelect
export type NewChallenge = typeof challenges.$inferInsert
export type Candidate = typeof candidates.$inferSelect
export type NewCandidate = typeof candidates.$inferInsert
