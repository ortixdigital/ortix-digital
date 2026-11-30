export function JsonLd({ data }: { data: object }) {
  const isPlaceholder = (value: unknown) => typeof value === "string" && value.includes("TODO_REPLACE");
  const json = JSON.stringify(data, (_key, value: unknown) => {
    if (Array.isArray(value)) return value.filter(item => !isPlaceholder(item));
    return isPlaceholder(value) ? undefined : value;
  }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
