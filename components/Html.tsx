export default function Html({ html }: { html: string }) {
  return <div className="contents" style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />;
}
