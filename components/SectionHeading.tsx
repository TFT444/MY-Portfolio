import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  kicker,
  title,
  subtitle,
}: {
  index: string;
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="relative mb-12 md:mb-16">
      <span className="watermark">{index}</span>
      <Reveal>
        <p className="kicker mb-4">// {kicker}</p>
        <h2 className="display text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
          {title}
          <span style={{ color: "var(--accent)" }}>.</span>
        </h2>
        {subtitle && (
          <p
            className="mt-6 max-w-2xl text-sm md:text-base uppercase tracking-wider"
            style={{ color: "var(--muted)" }}
          >
            {subtitle}
          </p>
        )}
      </Reveal>
    </div>
  );
}
