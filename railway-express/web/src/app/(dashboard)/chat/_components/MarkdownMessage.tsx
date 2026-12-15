import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
    h1: ({ children }) => (
        <h1 className="mt-4 mb-2 text-lg font-bold first:mt-0">{children}</h1>
    ),
    h2: ({ children }) => (
        <h2 className="mt-4 mb-2 text-base font-bold first:mt-0">{children}</h2>
    ),
    h3: ({ children }) => (
        <h3 className="mt-3 mb-1.5 text-sm font-bold first:mt-0">{children}</h3>
    ),
    h4: ({ children }) => (
        <h4 className="mt-3 mb-1.5 text-sm font-semibold first:mt-0">{children}</h4>
    ),
    p: ({ children }) => <p className="mb-2 leading-relaxed last:mb-0">{children}</p>,
    ul: ({ children }) => (
        <ul className="mb-2 list-disc space-y-1 pl-5 last:mb-0">{children}</ul>
    ),
    ol: ({ children }) => (
        <ol className="mb-2 list-decimal space-y-1 pl-5 last:mb-0">{children}</ol>
    ),
    li: ({ children }) => <li className="pl-0.5">{children}</li>,
    strong: ({ children }) => (
        <strong className="font-semibold text-slate-900">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    hr: () => <hr className="my-3 border-slate-300" />,
    a: ({ children, href }) => (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-blue-600 underline underline-offset-2"
        >
            {children}
        </a>
    ),
    blockquote: ({ children }) => (
        <blockquote className="my-2 border-l-4 border-slate-300 pl-3 text-slate-600 italic">
            {children}
        </blockquote>
    ),
    pre: ({ children }) => (
        <pre className="my-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit">
            {children}
        </pre>
    ),
    code: ({ children }) => (
        <code className="rounded bg-slate-200 px-1 py-0.5 font-mono text-[0.85em]">
            {children}
        </code>
    ),
    table: ({ children }) => (
        <div className="my-2 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">{children}</table>
        </div>
    ),
    th: ({ children }) => (
        <th className="border border-slate-300 bg-slate-200 px-2 py-1 font-semibold">
            {children}
        </th>
    ),
    td: ({ children }) => (
        <td className="border border-slate-300 px-2 py-1">{children}</td>
    ),
};

export default function MarkdownMessage({ text }: { text: string }) {
    return (
        <div className="text-sm leading-relaxed wrap-break-word">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                {text}
            </ReactMarkdown>
        </div>
    );
}
