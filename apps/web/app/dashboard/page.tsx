import { db } from "../../lib/db";
import { businessInputs, leads } from "../../lib/schema";
import { count, eq, avg } from "drizzle-orm";

export default async function DashboardPage() {
  const [totalInputs, totalLeads, avgLeadsPerInput] = await Promise.all([
    // Total business inputs
    db.select({ count: count() }).from(businessInputs).then(r => r[0]?.count || 0),

    // Total leads generated
    db.select({ count: count() }).from(leads).then(r => r[0]?.count || 0),

    // Avg leads per input
    db
      .select({
        inputId: leads.businessInputId,
        leadCount: count(leads.id),
      })
      .from(leads)
      .groupBy(leads.businessInputId)
      .then(results => {
        const avg =
          results.length > 0
            ? results.reduce((sum, r) => sum + r.leadCount, 0) / results.length
            : 0;
        return avg.toFixed(1);
      }),
  ]);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 bg-white shadow rounded-lg border">
          <h2 className="text-xl font-semibold">Business Inputs</h2>
          <p className="mt-2 text-3xl">{totalInputs}</p>
        </div>

        <div className="p-6 bg-white shadow rounded-lg border">
          <h2 className="text-xl font-semibold">Total Leads</h2>
          <p className="mt-2 text-3xl">{totalLeads}</p>
        </div>

        <div className="p-6 bg-white shadow rounded-lg border">
          <h2 className="text-xl font-semibold">Avg Leads/Input</h2>
          <p className="mt-2 text-3xl">{avgLeadsPerInput}</p>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-4">Recent Inputs</h2>
      <RecentInputsList />
    </div>
  );
}

async function RecentInputsList() {
  const inputs = await db
    .select()
    .from(businessInputs)
    .orderBy(businessInputs.createdAt)
    .limit(10);

  if (inputs.length === 0) {
    return <p>No inputs yet. Start by visiting /generate.</p>;
  }

  return (
    <div className="space-y-2">
      {inputs.map((input) => (
        <div key={input.id} className="p-4 border rounded hover:bg-gray-50">
          <h3 className="font-medium">{input.name}</h3>
          <p className="text-sm text-gray-600">
            <strong>Keywords:</strong> {input.keywords} | <strong>Location:</strong>{" "}
            {input.location}
          </p>
          <a
            href={`/leads/${input.id}`}
            className="text-blue-600 hover:underline text-sm"
          >
            View Leads →
          </a>
        </div>
      ))}
    </div>
  );
}