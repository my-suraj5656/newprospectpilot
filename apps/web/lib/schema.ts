import { pgTable, serial, text, integer, real, timestamp } from "drizzle-orm/pg-core";

export const businessInputs = pgTable("business_inputs", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  keywords: text("keywords").notNull(), // JSON string or array
  location: text("location").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  businessInputId: integer("business_input_id")
    .notNull()
    .references(() => businessInputs.id),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  address: text("address"),
  website: text("website"),
  score: real("score"),
  source: text("source").notNull(),
});

export const leadAnalysis = pgTable("lead_analysis", {
  id: serial("id").primaryKey(),
  leadId: integer("lead_id")
    .notNull()
    .references(() => leads.id),
  score: real("score"),
  emailDraft: text("email_draft"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const callLogs = pgTable("call_logs", {
  id: serial("id").primaryKey(),
  leadId: integer("lead_id")
    .notNull()
    .references(() => leads.id),
  outcome: text("outcome").notNull(), // contacted, no_answer, not_interested
  notes: text("notes"),
  timestamp: timestamp("timestamp").defaultNow(),
});