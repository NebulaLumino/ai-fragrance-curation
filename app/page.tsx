"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formData: form }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No output received.");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className={"text-3xl font-bold mb-2 text-orange-400"}>AI Fragrance Curation Report</h1>
        <p className="text-gray-400 mb-8">Generate personalized fragrance recommendations and collection curation</p>
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div className="space-y-3">
          <select value={form.fragranceFamily || ""} onChange={e => setForm(f => ({...f, fragranceFamily: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"><option value=""></option><option value="">Fragrance Family Preference</option><option value="floral">Floral</option><option value="woody">Woody</option><option value="fresh">Fresh / Citrus</option><option value="spicy">Spicy / Oriental</option><option value="gourmand">Gourmand</option><option value="fruity">Fruity</option><option value="green">Green / Aromatic</option><option value="unsure">Not sure / Open to all</option></select>
          <textarea placeholder="e.g. rose, sandalwood, bergamot, vanilla, oud" value={form.notesPreferred || ""} onChange={e => setForm(f => ({...f, notesPreferred: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 h-20" />
          <textarea placeholder="e.g. office, date night, formal events, daily wear, summer" value={form.occasions || ""} onChange={e => setForm(f => ({...f, occasions: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 h-20" />
          <textarea placeholder="Note how perfume reacts on your skin" value={form.skinChemistry || ""} onChange={e => setForm(f => ({...f, skinChemistry: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 h-20" />
          <textarea placeholder="List perfumes you currently own" value={form.existingCollection || ""} onChange={e => setForm(f => ({...f, existingCollection: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 h-20" />
          <select value={form.budget || ""} onChange={e => setForm(f => ({...f, budget: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"><option value=""></option><option value="">Budget</option><option value="drugstore">Drugstore ($30-$80)</option><option value="midrange">Mid-Range ($80-$200)</option><option value="niche">Niche / Designer ($200-$500)</option><option value="ultra-luxury">Ultra-Luxury ($500+)</option></select>
          <textarea placeholder="e.g. sensitive skin, asthma, avoid musk" value={form.allergySensitivities || ""} onChange={e => setForm(f => ({...f, allergySensitivities: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 h-20" />
          <select value={form.luxuryVsNiche || ""} onChange={e => setForm(f => ({...f, luxuryVsNiche: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"><option value=""></option><option value="">Luxury vs Niche Preference</option><option value="luxury">Luxury / Designer Brands</option><option value="niche">Niche / Independent Houses</option><option value="both">Both equally</option></select>
          </div>
          <button type="submit" disabled={loading}
            className={"w-full py-3 px-6 rounded-lg font-semibold bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white transition"}>
            {loading ? "Generating..." : "Generate"}
          </button>
        </form>
        {error && <div className="p-4 rounded-lg bg-red-900/50 text-red-300">{error}</div>}
        {output && <div className="p-6 rounded-lg bg-gray-800 whitespace-pre-wrap text-gray-200 font-mono text-sm border border-gray-700">{output}</div>}
      </div>
    </div>
  );
}
