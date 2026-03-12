"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const tags = ["work", "money", "relationship", "task", "decision", "health", "home", "future"];
const times = ["Early morning", "Morning", "Midday", "Afternoon", "Evening", "Late night"];

export default function TriageForm() {
  const router = useRouter();
  const [timeOfDay, setTimeOfDay] = useState("Midday");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [dump, setDump] = useState("");

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : prev.length < 2 ? [...prev, tag] : prev
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sessionStorage.setItem(
      "for-now-draft",
      JSON.stringify({ dump, timeOfDay, tags: selectedTags })
    );
    router.push("/result");
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: "2rem" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
        What’s taking up space in your head right now?
      </h1>

      <p style={{ fontSize: "1.1rem", color: "#706c63", marginBottom: "1rem" }}>
        And what kind of moment is this?
      </p>

      <p style={{ letterSpacing: "0.2em", textTransform: "uppercase", color: "#706c63", fontSize: "0.85rem" }}>
        It’s currently
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", margin: "0.75rem 0 1rem" }}>
        {times.map((time) => (
          <button
            key={time}
            type="button"
            onClick={() => setTimeOfDay(time)}
            style={{
              border: "1px solid #ded8cf",
              padding: "0.6rem 0.9rem",
              borderRadius: "999px",
              background: timeOfDay === time ? "#1f1e1a" : "transparent",
              color: timeOfDay === time ? "#f7f4ef" : "#706c63"
            }}
          >
            {time}
          </button>
        ))}
      </div>

      <textarea
        value={dump}
        onChange={(e) => setDump(e.target.value)}
        placeholder="Type what’s circling."
        style={{
          width: "100%",
          minHeight: "220px",
          border: "1px solid #ded8cf",
          borderRadius: "1rem",
          padding: "1rem",
          marginBottom: "1rem",
          background: "white"
        }}
        required
      />

      <p style={{ letterSpacing: "0.2em", textTransform: "uppercase", color: "#706c63", fontSize: "0.85rem" }}>
        This feels closest to
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", margin: "0.75rem 0 1rem" }}>
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => toggleTag(tag)}
            style={{
              border: "1px solid #ded8cf",
              padding: "0.6rem 0.9rem",
              borderRadius: "999px",
              background: selectedTags.includes(tag) ? "#1f1e1a" : "transparent",
              color: selectedTags.includes(tag) ? "#f7f4ef" : "#706c63"
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      <p style={{ marginBottom: "1rem", fontStyle: "italic", color: "#706c63" }}>
        Messy is allowed. Drama is allowed. Vagueness is allowed for now.
      </p>

      <button
        type="submit"
        disabled={!dump.trim()}
        style={{
          background: "#1f1e1a",
          color: "#f7f4ef",
          padding: "0.9rem 1.4rem",
          borderRadius: "999px",
          border: "none",
          opacity: !dump.trim() ? 0.6 : 1
        }}
      >
        Continue
      </button>
    </form>
  );
}