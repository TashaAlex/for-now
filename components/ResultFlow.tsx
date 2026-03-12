"use client";

import { useEffect, useState } from "react";

type Initial = {
  dump: string;
  timeOfDay: string;
  tags: string[];
  pattern: string;
  firstRead: string;
  challengePrompt: string;
  bucketTendency: string;
};

type Final = {
  finalBucket: string;
  reason: string;
  nextMove: string;
  timeTag: string;
};

export default function ResultFlow() {
  const [initial, setInitial] = useState<Initial | null>(null);
  const [brain, setBrain] = useState("Okay");
  const [sleep, setSleep] = useState("Fine");
  const [effort, setEffort] = useState("About 1 hour");
  const [eaten, setEaten] = useState("Yes");
  const [finalData, setFinalData] = useState<Final | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const raw = sessionStorage.getItem("for-now-initial");
    if (raw) {
      setInitial(JSON.parse(raw));
      return;
    }

    const draft = sessionStorage.getItem("for-now-draft");
    if (!draft) return;

    const parsed = JSON.parse(draft);

    fetch("/api/interpret", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(parsed)
    })
      .then(async (res) => {
        const text = await res.text();

        if (!res.ok) {
          throw new Error(text || "Interpret route failed");
        }

        return text ? JSON.parse(text) : null;
      })
      .then((data) => {
        if (!data) return;

        const merged = { ...parsed, ...data };
        sessionStorage.setItem("for-now-initial", JSON.stringify(merged));
        setInitial(merged);
      })
      .catch((err) => {
        console.error("Interpret error:", err);
        setError("Couldn’t generate the first read right now.");
      });
  }, []);

  async function finalize() {
    if (!initial) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/finalize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...initial,
          realityCheck: { brain, sleep, effort, eaten }
        })
      });

      const text = await res.text();

      if (!res.ok) {
        throw new Error(text || "Finalize route failed");
      }

      const data = text ? JSON.parse(text) : null;
      if (!data) {
        throw new Error("No result returned");
      }

      setFinalData(data);
    } catch (err) {
      console.error("Finalize error:", err);
      setError("Couldn’t generate the final result right now.");
    } finally {
      setLoading(false);
    }
  }

  if (error) {
    return (
      <div className="card" style={{ padding: "2rem" }}>
        <p
          style={{
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#706c63",
            fontSize: "0.85rem",
            marginBottom: "0.75rem"
          }}
        >
          Error
        </p>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "0.75rem" }}>
          {error}
        </h2>
        <p style={{ color: "#706c63" }}>
          If you’re using a real OpenAI key, your API quota may be unavailable right now.
          You can still continue by disabling the key temporarily and using fallback responses.
        </p>
      </div>
    );
  }

  if (!initial) {
    return (
      <div className="card" style={{ padding: "2rem" }}>
        Loading your read...
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      <section className="card" style={{ padding: "2rem" }}>
        <p
          style={{
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#706c63",
            fontSize: "0.85rem"
          }}
        >
          Here’s my first read
        </p>

        <h2
          style={{
            fontSize: "2rem",
            textTransform: "capitalize",
            margin: "0.5rem 0"
          }}
        >
          {initial.pattern}
        </h2>

        <p style={{ fontSize: "1.1rem", marginBottom: "0.75rem" }}>
          {initial.firstRead}
        </p>

        <p style={{ color: "#706c63" }}>{initial.challengePrompt}</p>
      </section>

      <section className="card" style={{ padding: "2rem" }}>
        <p
          style={{
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#706c63",
            fontSize: "0.85rem"
          }}
        >
          Quick reality check
        </p>

        <div style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
          <label>
            How’s your brain today?
            <select
              value={brain}
              onChange={(e) => setBrain(e.target.value)}
              style={{
                display: "block",
                width: "100%",
                marginTop: "0.4rem",
                padding: "0.8rem",
                borderRadius: "0.8rem",
                border: "1px solid #ded8cf"
              }}
            >
              {["Sharp", "Okay", "Foggy", "Fried"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>

          <label>
            How did you sleep?
            <select
              value={sleep}
              onChange={(e) => setSleep(e.target.value)}
              style={{
                display: "block",
                width: "100%",
                marginTop: "0.4rem",
                padding: "0.8rem",
                borderRadius: "0.8rem",
                border: "1px solid #ded8cf"
              }}
            >
              {["Well", "Fine", "Not great", "Badly"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>

          <label>
            How much focused effort do you realistically have left today?
            <select
              value={effort}
              onChange={(e) => setEffort(e.target.value)}
              style={{
                display: "block",
                width: "100%",
                marginTop: "0.4rem",
                padding: "0.8rem",
                borderRadius: "0.8rem",
                border: "1px solid #ded8cf"
              }}
            >
              {["Barely any", "About 30 min", "About 1 hour", "More than 1 hour"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>

          <label>
            Have you eaten recently?
            <select
              value={eaten}
              onChange={(e) => setEaten(e.target.value)}
              style={{
                display: "block",
                width: "100%",
                marginTop: "0.4rem",
                padding: "0.8rem",
                borderRadius: "0.8rem",
                border: "1px solid #ded8cf"
              }}
            >
              {["Yes", "No"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        </div>

        <p style={{ marginTop: "1rem", fontStyle: "italic", color: "#706c63" }}>
          Sometimes the problem is not your life. It’s your nervous system at 12:40.
        </p>

        <button
          onClick={finalize}
          disabled={loading}
          style={{
            marginTop: "1rem",
            background: "#1f1e1a",
            color: "#f7f4ef",
            padding: "0.9rem 1.4rem",
            borderRadius: "999px",
            border: "none",
            opacity: loading ? 0.6 : 1
          }}
        >
          {loading ? "Finalizing..." : "See result"}
        </button>
      </section>

      {finalData && (
        <section className="card" style={{ padding: "2rem" }}>
          <p
            style={{
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#706c63",
              fontSize: "0.85rem"
            }}
          >
            For now
          </p>

          <h3
            style={{
              fontSize: "2rem",
              textTransform: "capitalize",
              margin: "0.5rem 0"
            }}
          >
            {finalData.finalBucket.replaceAll("_", " ")}
          </h3>

          <p style={{ fontSize: "1.1rem", marginBottom: "0.75rem" }}>
            {finalData.reason}
          </p>

          <p>
            <strong>Next move:</strong> {finalData.nextMove}
          </p>

          <p style={{ color: "#706c63" }}>
            <strong>Time tag:</strong> {finalData.timeTag}
          </p>
        </section>
      )}
    </div>
  );
}