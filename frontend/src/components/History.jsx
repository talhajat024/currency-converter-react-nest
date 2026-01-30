export default function History({ history }) {
  if (!history.length) return null;

  return (
    <div className="mt-4">
      <h6 className="mb-3">Conversion History</h6>

      {history.map((h, i) => (
        <div key={i} className="card mb-2 shadow-sm">
          <div className="card-body p-3">
            <div className="fw-semibold">
              {h.amount} {h.from} → {h.to}
            </div>
            <div className="text-primary">{h.result}</div>
            <small className="text-muted">{h.dateTime}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
