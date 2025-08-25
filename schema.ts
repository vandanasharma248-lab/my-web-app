import { drizzle } from "drizzle-orm/node-postgres";
import { pgTable, serial, text, integer, jsonb, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User profiles with gaming-style progression
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  avatar: text("avatar").default(""),
  level: integer("level").default(1),
  experiencePoints: integer("experience_points").default(0),
  personalityType: text("personality_type").default(""),
  skills: jsonb("skills").$type<string[]>().default([]),
  achievements: jsonb("achievements").$type<Achievement[]>().default([]),
  jobPreferences: jsonb("job_preferences").$type<JobPreferences>(),
  isInVR: boolean("is_in_vr").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Job listings from companies
export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  requiredSkills: jsonb("required_skills").$type<string[]>().default([]),
  personalityMatch: text("personality_match").default(""),
  location: text("location").default(""),
  salary: text("salary").default(""),
  experienceLevel: text("experience_level").default(""),
  isVRAccessible: boolean("is_vr_accessible").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Companies participating in job fair
export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  logo: text("logo"),
  description: text("description"),
  industry: text("industry"),
  size: text("size"),
  vrBoothUrl: text("vr_booth_url"),
  isVREnabled: boolean("is_vr_enabled").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Job matching results from the game
export const matches = pgTable("matches", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  jobId: integer("job_id").notNull(),
  matchScore: integer("match_score").notNull(),
  matchReason: text("match_reason"),
  userInterest: text("user_interest"), // interested, not_interested, maybe
  gameCompleted: boolean("game_completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// VR session tracking
export const vrSessions = pgTable("vr_sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  sessionType: text("session_type").notNull(), // job_fair, company_visit, skill_assessment
  duration: integer("duration"), // in minutes
  companiesVisited: jsonb("companies_visited").$type<number[]>().default([]),
  interactionData: jsonb("interaction_data").$type<any>(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Type definitions
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
  category: "skill" | "social" | "career" | "vr";
}

export interface JobPreferences {
  industries: string[];
  locations: string[];
  salaryRange: { min: number; max: number };
  workStyle: "remote" | "hybrid" | "onsite";
  experienceLevel: string;
}

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  level: true,
  experiencePoints: true,
  isInVR: true,
  createdAt: true,
});

export const insertJobSchema = createInsertSchema(jobs).omit({
  id: true,
  createdAt: true,
});

export const insertCompanySchema = createInsertSchema(companies).omit({
  id: true,
  createdAt: true,
});

export const insertMatchSchema = createInsertSchema(matches).omit({
  id: true,
  createdAt: true,
});

export const insertVRSessionSchema = createInsertSchema(vrSessions).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Job = typeof jobs.$inferSelect;
export type InsertJob = z.infer<typeof insertJobSchema>;

export type Company = typeof companies.$inferSelect;
export type InsertCompany = z.infer<typeof insertCompanySchema>;

export type Match = typeof matches.$inferSelect;
export type InsertMatch = z.infer<typeof insertMatchSchema>;

export type VRSession = typeof vrSessions.$inferSelect;
export type InsertVRSession = z.infer<typeof insertVRSessionSchema>;