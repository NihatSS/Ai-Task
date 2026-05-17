import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { jsPDF } from "jspdf";
import toast from "react-hot-toast";
import { Download, RotateCcw } from "lucide-react";
import StatBar from "../components/StatBar.jsx";
import SuspiciousList from "../components/SuspiciousList.jsx";

const Results = () => {
  const location = useLocation();
  const result = useMemo(() => {
    if (location.state?.result) return location.state.result;
    const saved = localStorage.getItem("latestAnalysis");
    return saved ? JSON.parse(saved) : null;
  }, [location.state]);

  const exportPdf = () => {
    if (!result) return;

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("AI Exam Cheating Detector Result", 14, 18);
    doc.setFontSize(11);
    doc.text(`Verdict: ${result.verdict}`, 14, 34);
    doc.text(`AI Probability: ${result.aiProbability}%`, 14, 44);
    doc.text(`Human Probability: ${result.humanProbability}%`, 14, 54);
    doc.text("Explanation:", 14, 70);
    doc.text(doc.splitTextToSize(result.explanation, 180), 14, 80);

    if (result.writingSignals) {
      const signals = Object.entries(result.writingSignals)
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n");
      doc.text("Writing Signals:", 14, 108);
      doc.text(doc.splitTextToSize(signals, 180), 14, 118);
    }

    if (result.suspiciousSentences?.length) {
      doc.text("Suspicious Sentences:", 14, 150);
      doc.text(doc.splitTextToSize(result.suspiciousSentences.join("\n"), 180), 14, 160);
    }

    doc.save("ai-detection-result.pdf");
    toast.success("PDF exported");
  };

  if (!result) {
    return (
      <section className="glass-card mx-auto max-w-2xl rounded-lg p-8 text-center">
        <h1 className="text-2xl font-semibold text-white">No result found</h1>
        <p className="mt-3 text-slate-300">Analyze a text first to see the result page.</p>
        <Link to="/" className="mt-6 inline-flex rounded-md bg-teal-400 px-5 py-3 font-semibold text-slate-950">
          Start analysis
        </Link>
      </section>
    );
  }

  return (
    <section className="animate-rise space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-400">Analysis result</p>
          <h1 className="text-3xl font-bold text-white">{result.verdict}</h1>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={exportPdf}
            className="inline-flex items-center gap-2 rounded-md border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
          >
            <Download size={17} /> Export PDF
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md bg-teal-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
          >
            <RotateCcw size={17} /> New analysis
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="glass-card rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white">Probability scores</h2>
          <div className="mt-6 space-y-6">
            <StatBar label="AI-generated probability" value={result.aiProbability} tone="red" />
            <StatBar label="Human-written probability" value={result.humanProbability} />
          </div>
        </div>

        <div className="glass-card rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white">Detailed explanation</h2>
          <p className="mt-4 leading-7 text-slate-300">{result.explanation}</p>
        </div>
      </div>

      <div className="glass-card rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white">Suspicious sentences</h2>
        <div className="mt-4">
          <SuspiciousList sentences={result.suspiciousSentences} />
        </div>
      </div>

      <div className="glass-card rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white">Writing signals</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries(result.writingSignals || {}).map(([label, value]) => (
            <div key={label} className="rounded-lg border border-white/10 bg-slate-950/60 p-4">
              <p className="text-xs uppercase text-slate-500">{label.replace(/([A-Z])/g, " $1")}</p>
              <p className="mt-2 font-semibold text-slate-100">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
