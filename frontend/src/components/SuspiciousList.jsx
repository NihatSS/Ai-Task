const SuspiciousList = ({ sentences = [] }) => {
  if (!sentences.length) {
    return <p className="text-sm text-slate-400">No specific suspicious sentences were flagged.</p>;
  }

  return (
    <div className="space-y-3">
      {sentences.map((sentence, index) => (
        <blockquote
          key={`${sentence}-${index}`}
          className="rounded-lg border border-amber-300/20 bg-amber-300/10 p-4 text-sm text-amber-50"
        >
          {sentence}
        </blockquote>
      ))}
    </div>
  );
};

export default SuspiciousList;
