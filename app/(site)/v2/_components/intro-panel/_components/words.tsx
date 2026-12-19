// marks each word for the entrance; they stay inline so the title still counts as one block for LCP
export function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 ? " " : null}
      <span data-in="word">{word}</span>
    </span>
  ))
}
