export default function Masthead({ totalCount, activeCount, completedCount }) {
  return (
    <header className="masthead">
      <div className="masthead-overline">Personal Dashboard · Daily Planner</div>
      <h1 className="masthead-title">
        Todo<span className="masthead-accent">.</span>
      </h1>
      <div className="masthead-meta">
        <span><span className="stat-badge">{activeCount}</span> active</span>
        <span><span className="stat-badge">{completedCount}</span> completed</span>
        <span>{totalCount} total items</span>
      </div>
    </header>
  );
}