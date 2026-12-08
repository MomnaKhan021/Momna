// Decorative twinkling gold sparkles (pure CSS, deterministic positions, hidden for reduced motion).
const COUNT = 22;
const rand = (i, k) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function Sparkles({ className = "" }) {
  return (
    <div aria-hidden="true" className={`sparkles pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {Array.from({ length: COUNT }, (_, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: `${(rand(i, 1) * 100).toFixed(1)}%`,
            top: `${(rand(i, 2) * 100).toFixed(1)}%`,
            width: `${(6 + rand(i, 3) * 10).toFixed(0)}px`,
            height: `${(6 + rand(i, 3) * 10).toFixed(0)}px`,
            animationDelay: `${(rand(i, 4) * 5).toFixed(2)}s`,
            animationDuration: `${(3 + rand(i, 5) * 4).toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  );
}
