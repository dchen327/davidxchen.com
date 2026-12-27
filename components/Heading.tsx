export default function Heading({
  text,
  isLight = false,
}: {
  text: string;
  isLight?: boolean;
}) {
  return (
    <h2
      className={`title is-2 has-text-centered ${
        isLight ? "has-text-light" : ""
      }`}
    >
      {text}
    </h2>
  );
}
