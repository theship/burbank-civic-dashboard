import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Markdown({ text }: { text: string }) {
  return (
    <div className="doc">
      {/* singleTilde: false — the research docs use "~" for approximate figures */}
      <ReactMarkdown remarkPlugins={[[remarkGfm, { singleTilde: false }]]}>
        {text}
      </ReactMarkdown>
    </div>
  );
}
