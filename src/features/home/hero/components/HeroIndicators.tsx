interface HeroIndicatorsProps {
  total?: number;
  active?: number;
}

export function HeroIndicators({
  total = 3,
  active = 0,
}: HeroIndicatorsProps) {
  return (
    <div className="flex justify-center gap-3">
      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Go to slide ${index + 1}`}
          className={`
            h-3
            w-3
            rounded-full
            transition-all
            ${
              index === active
                ? "bg-primary"
                : "bg-muted"
            }
          `}
        />
      ))}
    </div>
  );
}