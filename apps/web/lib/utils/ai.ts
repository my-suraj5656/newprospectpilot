export async function analyzeLead(lead: any) {
  const score = Math.random() * 0.5 + 0.5; // 0.5 to 1.0
  const emailDraft = `Hi ${lead.name},\n\nI noticed your business in ${lead.location || 'your area'} and thought we could help you grow with targeted outreach.\n\nWould love to connect!\n\nBest,\n[Your Name]`;

  return { score: parseFloat(score.toFixed(2)), emailDraft };
}