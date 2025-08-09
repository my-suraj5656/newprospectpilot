import { db } from "../../../lib/db";
import { leads, leadAnalysis } from "../../../lib/schema";
import { eq } from "drizzle-orm";

export default async function LeadsPage({
  params,
}: {
  params: { id: string };
}) {
  const inputId = parseInt(params.id);

  const results = await db
    .select({
      lead: leads,
      analysis: leadAnalysis,
    })
    .from(leads)
    .leftJoin(leadAnalysis, eq(leads.id, leadAnalysis.leadId))
    .where(eq(leads.businessInputId, inputId));

  if (results.length === 0) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">No Leads Found</h1>
        <p>Wait for the worker to process or check the job queue.</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Leads for Input #{inputId}</h1>

      <div className="space-y-6">
        {results.map(({ lead, analysis }) => (
          <div key={lead.id} className="border p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold">{lead.name}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {lead.email && (
                <p>
                  <strong>Email:</strong> {lead.email}
                </p>
              )}
              {lead.phone && (
                <p>
                  <strong>Phone:</strong> {lead.phone}
                </p>
              )}
              {lead.address && (
                <p>
                  <strong>Address:</strong> {lead.address}
                </p>
              )}
              {lead.website && (
                <p>
                  <strong>Website:</strong>{" "}
                  <a
                    href={`https://${lead.website}`}
                    target="_blank"
                    className="text-blue-600"
                  >
                    {lead.website}
                  </a>
                </p>
              )}
            </div>

            <div className="mt-4">
              <label className="block font-medium mb-1">
                AI-Generated Email Draft
              </label>
              <textarea
                defaultValue={analysis?.emailDraft || "No draft available"}
                className="w-full p-3 border rounded h-32"
                readOnly
              />
            </div>

            <div className="mt-4 text-sm text-gray-600">
              <strong>Score:</strong> {analysis?.score?.toFixed(2) || "N/A"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
