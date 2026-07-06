import { useState } from "react";

export default function Home() {
  const [material, setMaterial] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [emptyNotice, setEmptyNotice] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    // Reset previous state on every submit
    setError(null);
    setResult(null);
    setEmptyNotice(false);

    const trimmed = material.trim();

    // Handle the empty input case with a friendly message, no API call.
    if (!trimmed) {
      setEmptyNotice(true);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ material: trimmed }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Handle API failure with a clear message, never crash the page.
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setResult(data.result);
    } catch (err) {
      // Network failure, JSON parse failure, etc.
      setError("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <div className="card">
        <h1>Buildanta Material Helper</h1>
        <p className="subtitle">
          Type a construction material and get 3 quick things to check before buying it.
        </p>

        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="e.g. TMT bar, cement, tiles"
            value={material}
            onChange={(e) => {
              setMaterial(e.target.value);
              if (emptyNotice) setEmptyNotice(false);
            }}
            className="input"
          />
          <button type="submit" className="button" disabled={loading}>
            {loading ? "Checking..." : "Submit"}
          </button>
        </form>

        {emptyNotice && (
          <p className="notice">Please type a material first — e.g. "cement" or "tiles".</p>
        )}

        {error && <p className="error">{error}</p>}

        {loading && <p className="loading">Getting suggestions…</p>}

        {result && (
          <div className="result">
            <h2>Before you buy {material.trim()}:</h2>
            <p className="resultText">{result}</p>
          </div>
        )}
      </div>
    </main>
  );
}
