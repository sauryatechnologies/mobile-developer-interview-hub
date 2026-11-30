
import { Highlight, themes } from 'prism-react-renderer'
import CopyButton from './CopyButton'

export default function CodeBlock({
  code = '',
  language = 'javascript',
}) {
  const prismLanguage = ['swift', 'kotlin', 'dart'].includes(language)
    ? 'javascript'
    : language

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          {language}
        </span>
        <CopyButton text={code} />
      </div>

      <Highlight
        theme={themes.vsDark}
        code={code.trim()}
        language={prismLanguage}
      >
        {({
          className,
          style,
          tokens,
          getLineProps,
          getTokenProps,
        }) => (
          <pre
            className={`${className} overflow-x-auto p-4 text-sm leading-6`}
            style={{ ...style, background: 'transparent' }}
          >
            {tokens.map((line, lineIndex) => (
              <div key={lineIndex} {...getLineProps({ line })}>
                {line.map((token, tokenIndex) => (
                  <span
                    key={tokenIndex}
                    {...getTokenProps({ token })}
                  />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  )
}
