/** A tilted wall of store pages that scrolls slowly behind the banner photo. Decorative only. */
export default function HeroWall({ stores }) {
  const tiles = stores.filter((s) => s.thumb);
  if (tiles.length < 6) return null;
  const cols = [0, 1, 2].map((c) => tiles.filter((_, i) => i % 3 === c));
  return (
    <div className="wall" aria-hidden="true">
      <div className="wall-in">
        {cols.map((col, c) => (
          <div className={`wall-col${c === 1 ? " down" : ""}`} key={c}>
            {[...col, ...col].map((s, i) => (
              <div className="wall-tile" key={`${s.url}-${i}`}>
                <img src={s.thumb} alt="" loading="lazy" decoding="async" width="440" height="317" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
