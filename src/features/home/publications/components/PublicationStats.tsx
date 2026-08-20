interface PublicationStatsProps {
  totalBooks?: string;
  languages?: string;
  establishedYear?: string;
}

export function PublicationStats({
  totalBooks = "5200+",
  languages = "24",
  establishedYear = "1954",
}: PublicationStatsProps) {
  return (
    <div
      className="
        flex
        flex-wrap
        items-center
        justify-center
        gap-x-8
        gap-y-3
        text-sm
        text-muted-foreground
      "
    >
      <span>
        <strong className="text-foreground">
          {totalBooks}
        </strong>{" "}
        Books
      </span>

      <span>
        <strong className="text-foreground">
          {languages}
        </strong>{" "}
        Languages
      </span>

      <span>
        Since{" "}
        <strong className="text-foreground">
          {establishedYear}
        </strong>
      </span>
    </div>
  );
}