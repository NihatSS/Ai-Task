import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Search } from "lucide-react";
import { getHistory } from "../api/apiClient.js";
import HistoryCard from "../components/HistoryCard.jsx";

const History = () => {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await getHistory();
        setItems(data);
      } catch (error) {
        toast.error(error.response?.data?.message || "Could not load history.");
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  const filteredItems = useMemo(() => {
    const query = search.toLowerCase();
    return items.filter((item) =>
      `${item.verdict} ${item.explanation} ${item.submittedText}`.toLowerCase().includes(query)
    );
  }, [items, search]);

  return (
    <section className="animate-rise space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-slate-400">Saved database records</p>
          <h1 className="text-3xl font-bold text-white">Analysis history</h1>
        </div>
        <label className="relative block w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search history..."
            className="w-full rounded-lg border border-white/10 bg-slate-950/70 py-3 pl-10 pr-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-teal-300/60"
          />
        </label>
      </div>

      {loading ? (
        <div className="glass-card rounded-lg p-8 text-center text-slate-300">Loading history...</div>
      ) : filteredItems.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredItems.map((item) => (
            <HistoryCard key={item._id} item={item} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-lg p-8 text-center text-slate-300">
          No matching analyses found.
        </div>
      )}
    </section>
  );
};

export default History;
