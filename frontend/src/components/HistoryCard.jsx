import { Link } from "react-router-dom";

const HistoryCard = ({ item }) => {
  const createdAt = new Date(item.createdAt).toLocaleString();
  const preview = item.submittedText.length > 180 ? `${item.submittedText.slice(0, 180)}...` : item.submittedText;

  return (
    <article className="glass-card rounded-lg p-5 transition hover:-translate-y-1 hover:border-teal-300/35">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm text-slate-400">{createdAt}</p>
          <h3 className="mt-1 text-lg font-semibold text-white">{item.verdict}</h3>
        </div>
        <div className="rounded-md bg-slate-900 px-3 py-2 text-sm text-teal-200">
          AI {item.aiProbability}% / Human {item.humanProbability}%
        </div>
      </div>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-300">{preview}</p>
      <Link
        to="/results"
        state={{ result: item }}
        className="mt-4 inline-flex rounded-md border border-white/10 px-3 py-2 text-sm text-slate-200 transition hover:bg-white/10"
      >
        View result
      </Link>
    </article>
  );
};

export default HistoryCard;
