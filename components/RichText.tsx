/**
 * Renders a string with **bold** markers as text with <strong> segments.
 * Used so resume data can highlight keywords without storing JSX.
 */
export default function RichText({ text, boldClassName }: { text: string; boldClassName?: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className={boldClassName}>
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
