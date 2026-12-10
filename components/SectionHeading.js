import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, text, id }) {
  return (
    <Reveal className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="h2">
        {title}
      </h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-mute">{text}</p>}
    </Reveal>
  );
}
