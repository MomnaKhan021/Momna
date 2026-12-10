/** Browser-window chrome around a screenshot so each project reads as a real, live site. */
export default function BrowserFrame({ url = "", label = "", children, className = "" }) {
  let host = label;
  if (url) {
    try {
      host = new URL(url).hostname.replace(/^www\./, "");
    } catch {
      host = url;
    }
  }
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_30px_80px_-40px_rgba(45,212,191,0.35)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-line bg-raise px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-ink/70 px-3 py-1 text-center text-xs text-mute">{host}</span>
      </div>
      {children}
    </div>
  );
}
