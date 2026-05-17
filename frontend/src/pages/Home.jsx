import { useState } from "react";
import { analyzeText, testBackend } from "../api/apiClient.js";

const Home = () => {
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [testMessage, setTestMessage] = useState("");

  const handleTestBackend = async () => {
    setError("");
    setTestMessage("");

    try {
      const data = await testBackend();
      setTestMessage(data.message);
    } catch (requestError) {
      console.error("Backend test failed:", requestError);
      setError("Backend test failed. Make sure the backend is running on port 5000.");
    }
  };

  const handleAnalyze = async () => {
    setError("");
    setResult(null);

    if (inputText.trim().length < 10) {
      setError("Please type at least 10 characters.");
      return;
    }

    setLoading(true);

    try {
      const data = await analyzeText(inputText);
      setResult(data);
    } catch (requestError) {
      console.error("Analyze request failed:", requestError);
      setError(
        requestError.response?.data?.message ||
          "Could not connect to the backend. Check CORS, backend port, and MongoDB logs."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl rounded-lg border border-slate-700 bg-slate-900 p-6">
      <h1 className="text-3xl font-bold text-white">AI Exam Cheating Detector</h1>
      <p className="mt-2 text-slate-300">
        Paste student text below and send it to the Express backend for analysis.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleTestBackend}
          className="rounded bg-slate-700 px-4 py-2 text-white hover:bg-slate-600"
        >
          Test Backend
        </button>
        {testMessage && <p className="py-2 text-green-300">{testMessage}</p>}
      </div>

      <textarea
        value={inputText}
        onChange={(event) => setInputText(event.target.value)}
        placeholder="Type or paste homework, essay, or exam answer here..."
        className="mt-5 min-h-48 w-full rounded border border-slate-700 bg-slate-950 p-4 text-white outline-none focus:border-teal-400"
      />

      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-sm text-slate-400">{inputText.length} characters</span>
        <button
          type="button"
          onClick={handleAnalyze}
          disabled={loading}
          className="rounded bg-teal-500 px-5 py-2 font-semibold text-slate-950 hover:bg-teal-400 disabled:opacity-60"
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {error && (
        <div className="mt-5 rounded border border-red-400/40 bg-red-500/10 p-4 text-red-200">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6 space-y-4 rounded-lg border border-slate-700 bg-slate-950 p-5">
          <h2 className="text-2xl font-semibold text-white">Analysis Result</h2>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded bg-slate-800 p-4">
              <p className="text-sm text-slate-400">AI Probability</p>
              <p className="text-2xl font-bold text-red-300">{result.aiProbability}%</p>
            </div>
            <div className="rounded bg-slate-800 p-4">
              <p className="text-sm text-slate-400">Human Probability</p>
              <p className="text-2xl font-bold text-green-300">{result.humanProbability}%</p>
            </div>
            <div className="rounded bg-slate-800 p-4">
              <p className="text-sm text-slate-400">Verdict</p>
              <p className="text-lg font-bold text-teal-300">{result.verdict}</p>
            </div>
          </div>

          <div className="rounded bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Explanation</p>
            <p className="mt-2 text-slate-100">{result.explanation}</p>
          </div>

          <div className="rounded bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Suspicious Sentences</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-100">
              {(result.suspiciousSentences || []).map((sentence, index) => (
                <li key={`${sentence}-${index}`}>{sentence}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
