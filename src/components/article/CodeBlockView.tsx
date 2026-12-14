import React from 'react'
import { codeToHtml } from 'shiki'
import { CopyCodeButton } from './CopyCodeButton'

interface CodeBlockViewProps {
  code: string
  language?: string
}

export async function CodeBlockView({ code, language = 'plaintext' }: CodeBlockViewProps) {
  let html: string
  try {
    html = await codeToHtml(code, {
      lang: language || 'plaintext',
      theme: 'github-dark-default',
    })
  } catch {
    html = await codeToHtml(code, {
      lang: 'plaintext',
      theme: 'github-dark-default',
    })
  }

  return (
    <div className="not-prose my-6 overflow-hidden rounded-md border border-border bg-[#0d1117]">
      <div className="flex items-center justify-between border-b border-border bg-panel px-4 py-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-signal">
          {language || 'plaintext'}
        </span>
        <CopyCodeButton code={code} />
      </div>
      <div
        className="overflow-x-auto p-4 text-sm leading-relaxed [&_pre]:!m-0 [&_pre]:!bg-transparent [&_pre]:!p-0"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
