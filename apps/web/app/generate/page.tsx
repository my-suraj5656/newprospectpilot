"use client";

import { useState } from "react";

export default function GeneratePage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      keywords: formData.get("keywords"),
      location: formData.get("location"),
    };

    try {
      const res = await fetch("/api/lead/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
        e.currentTarget.reset();
      } else {
        const err = await res.json();
        alert("Error: " + err.error);
      }
    } catch (err) {
      alert("Network error: " + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Generate Leads</h1>

      {success && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">
          ✅ Lead generation started! Check the worker logs.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Business Name</label>
          <input
            name="name"
            type="text"
            required
            className="w-full p-2 border rounded"
            placeholder="e.g., My Marketing Agency"
          />
        </div>

        <div>
          <label className="block font-medium">Keywords</label>
          <input
            name="keywords"
            type="text"
            required
            className="w-full p-2 border rounded"
            placeholder="e.g., digital marketing"
          />
        </div>

        <div>
          <label className="block font-medium">Location</label>
          <input
            name="location"
            type="text"
            required
            className="w-full p-2 border rounded"
            placeholder="e.g., Austin, TX"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Generating..." : "Generate Leads"}
        </button>
      </form>
    </div>
    </>
  );
}