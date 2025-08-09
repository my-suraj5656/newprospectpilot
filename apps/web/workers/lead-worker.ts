// workers/lead-worker.ts
import { Worker } from "bullmq";
import { connection } from "../lib/queue";
import { db } from "../lib/db";
import { leads, leadAnalysis } from "../lib/schema";
import { fetchLeads } from "../lib/utils/scraper";
import { analyzeLead } from "../lib/queue";

export const worker = new Worker(
  "leadQueue",
  async (job) => {
    if (job.name === "generate-leads") {
      const { inputId, keywords, location } = job.data;
      const rawLeads = await fetchLeads(keywords, location);

      for (const lead of rawLeads) {
        const [dbLead] = await db
          .insert(leads)
          .values({
            businessInputId: inputId,
            name: lead.name,
            email: lead.email || null,
            phone: lead.phone || null,
            address: lead.address || null,
            website: lead.website || null,
            score: lead.score || null,
            source: "outscraper",
          })
          .onConflictDoNothing()
          .returning();

        if (dbLead) {
          const analysis = await analyzeLead(dbLead);
          await db.insert(leadAnalysis).values({
            leadId: dbLead.id,
            score: analysis.score,
            emailDraft: analysis.emailDraft,
          });
        }
      }
    }
  },
  { connection }
);

// worker.on("completed", (job) => console.log(`✅ Job ${job.id} completed`));
// worker.on("failed", (job, err) => console.error(`❌ Job ${job.id} failed:`, err));
