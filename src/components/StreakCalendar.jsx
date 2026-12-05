export default function StreakCalendar({ days = {} }) {
  const list = Array.from({ length: 28 }, (_, i) =>
    new Date(Date.now() - (27 - i) * 864e5).toISOString().slice(0, 10));
  let streak = 0;
  for (let i = 27; i >= 0 && days[list[i]]; i--) streak++;
  return (
    <div>
      <h3>Streak: {streak} day{streak === 1 ? "" : "s"}</h3>
      <div className="cal">
        {list.map(d => <i key={d} title={d} className={days[d] ? "hit" : ""} />)}
      </div>
    </div>
  );
}