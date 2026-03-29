"use client";

import { useState } from "react";
import { generateText } from "ai";
import { deepseek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return deepseek("deepseek-chat");
}

export default function Home() {
  const [form, setForm] = useState({
    lifeSituation: "",
    dominantStory: "",
    uniqueOutcomes: "",
    values: "",
    centralRelationships: "",
    therapeuticContext: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const { text } = await generateText({
        model: getDeepSeekClient(),
        system:
          "You are a narrative therapy practitioner. Based on Michael White and David Epston's narrative therapy approach, help the user understand and reshape their life story. Identify dominant narratives, find unique outcomes (times the story wasn't true), and generate re-authoring exercises. Be empathetic, gentle, and insightful. Format with clear markdown headings.",
        prompt: `Create a comprehensive narrative identity and life story editing package based on the following information:

**Current Life Situation & Transition:** ${form.lifeSituation}
**Dominant Narrative You Tell Yourself:** ${form.dominantStory}
**Recent Times That Contradicted This Narrative:** ${form.uniqueOutcomes}
**Values That Matter Most to You:** ${form.values}
**Relationships Central to Your Story:** ${form.centralRelationships}
**Therapeutic Context:** ${form.therapeuticContext}

Please generate:
1. **Life Chapter Map** — A segmentation of where you've been (life chapters and transitions)
2. **Dominant Story Articulation** — A clear statement of the dominant narrative with evidence supporting it
3. **Unique Outcomes List** — Specific times the dominant story WASN'T true — contradictions and exceptions
4. **Re-Authored Alternative Story** — A new, more empowering narrative based on the unique outcomes
5. **Values Evidence Log** — Specific proofs of your values in action (not just intentions)
6. **Letter to Your Future Self** — A reflective letter writing prompt with suggested structure
7. **Ethical Will / Legacy Letter Draft** — What you want to pass on to future generations
8. **Next Chapter Outline** — Who you want to be going forward, based on the re-authored story`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1
            className="text-4xl font-bold mb-3"
            style={{ color: "#a855f7" }}
          >
            Narrative Identity & Life Story Editor
          </h1>
          <p className="text-gray-400 text-lg">
            Understand and reshape your life narrative through therapeutic workbook exercises
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-8 space-y-6"
        >
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Current Life Situation & Transition
            </label>
            <textarea
              name="lifeSituation"
              value={form.lifeSituation}
              onChange={handleChange}
              rows={3}
              required
              placeholder="Where are you in life right now? What transitions or challenges are you facing?"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Dominant Narrative You Tell Yourself
            </label>
            <textarea
              name="dominantStory"
              value={form.dominantStory}
              onChange={handleChange}
              rows={3}
              required
              placeholder="e.g. I'm not disciplined enough, I always struggle with money, I can't maintain relationships"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Recent Times That Contradicted This Narrative
            </label>
            <textarea
              name="uniqueOutcomes"
              value={form.uniqueOutcomes}
              onChange={handleChange}
              rows={3}
              placeholder="When were times you acted differently? When did the dominant story NOT apply?"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Values That Matter Most to You
              </label>
              <input
                type="text"
                name="values"
                value={form.values}
                onChange={handleChange}
                required
                placeholder="e.g. Loyalty, creativity, justice, freedom, family"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Therapeutic Context
              </label>
              <select
                name="therapeuticContext"
                value={form.therapeuticContext}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
              >
                <option value="" className="bg-gray-900">Select...</option>
                <option value="Personal work / self-reflection" className="bg-gray-900">Personal work / self-reflection</option>
                <option value="Working with a therapist" className="bg-gray-900">Working with a therapist</option>
                <option value="Life coaching" className="bg-gray-900">Life coaching</option>
                <option value="Support group" className="bg-gray-900">Support group</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Relationships Central to Your Story
            </label>
            <textarea
              name="centralRelationships"
              value={form.centralRelationships}
              onChange={handleChange}
              rows={2}
              placeholder="Who have been the key people in shaping your life narrative?"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: "#a855f7" }}
          >
            {loading ? "Generating Your Narrative Therapy Package..." : "Generate Narrative Identity Package"}
          </button>
        </form>

        {error && (
          <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-4 text-red-400 mb-6">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <h2
              className="text-2xl font-bold mb-6"
              style={{ color: "#a855f7" }}
            >
              Your Narrative Therapy Package
            </h2>
            <div className="prose prose-invert prose-purple max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
