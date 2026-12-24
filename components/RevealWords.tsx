// Section titles rise word by word out of an invisible baseline, the same move as
// the hero headline. The outer span clips and is what ScrollFx observes; the inner
// span is what moves (an element translated out of a clipped box would never count
// as intersecting).
export default function RevealWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="reveal-word" data-reveal style={{ "--i": i } as React.CSSProperties}>
            <span>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
