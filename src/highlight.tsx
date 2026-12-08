import { type ReactNode } from 'react'
import { type Lang } from './projects.ts'

// A small tokenizer for the two languages the install panel shows. It only
// has to be right for the snippets in src/projects.ts, which is why it is a
// few regular expressions rather than a dependency.

type Token = [cls: string | null, text: string]

const YAML_VALUE =
  /("[^"]*"|'[^']*')|([{}[\],])|([A-Za-z_][\w.-]*)(?=:(?:\s|$|,|}))|(\btrue\b|\bfalse\b|\bnull\b)|(\b\d+(?:\.\d+)*\b)|(\s+)|([^\s{}[\],"']+)/g

function yamlLine(line: string): Token[] {
  const tokens: Token[] = []
  // A comment runs from an unquoted "#" to the end of the line.
  const comment = line.match(/(^|\s)#.*$/)
  const body = comment ? line.slice(0, comment.index! + comment[1].length) : line
  const trailing = comment ? line.slice(comment.index! + comment[1].length) : ''

  if (body.trim() === '---') {
    tokens.push(['tok-doc', body])
  } else {
    for (const match of body.matchAll(YAML_VALUE)) {
      const [text, str, punct, key, bool, num, space] = match
      if (str) tokens.push(['tok-str', text])
      else if (punct) tokens.push(['tok-punct', text])
      else if (key) tokens.push(['tok-key', text])
      else if (bool) tokens.push(['tok-bool', text])
      else if (num) tokens.push(['tok-num', text])
      else if (space) tokens.push([null, text])
      else if (text === ':') tokens.push(['tok-punct', text])
      else tokens.push(['tok-val', text])
    }
  }
  if (trailing) tokens.push(['tok-cmt', trailing])
  return tokens
}

const SH_WORD = /(\\$)|(--?[\w.-]+)|(\s+)|(\S+)/g

function shLine(line: string, first: boolean): Token[] {
  const tokens: Token[] = []
  let sawCommand = !first
  for (const match of line.matchAll(SH_WORD)) {
    const [text, cont, flag, space] = match
    if (cont) tokens.push(['tok-cont', text])
    else if (flag) tokens.push(['tok-flag', text])
    else if (space) tokens.push([null, text])
    else if (!sawCommand) {
      tokens.push(['tok-cmd', text])
      sawCommand = true
    } else if (text.includes('=')) {
      // name=value, as in --set a.b=true: the value is a string.
      const at = text.indexOf('=')
      tokens.push([null, text.slice(0, at)], ['tok-punct', '='], ['tok-val', text.slice(at + 1)])
    } else tokens.push([null, text])
  }
  return tokens
}

export function highlight(code: string, lang: Lang): ReactNode[] {
  const lines = code.split('\n')
  return lines.flatMap((line, index) => {
    const tokens = lang === 'yaml' ? yamlLine(line) : shLine(line, index === 0)
    const nodes: ReactNode[] = tokens.map(([cls, text], i) =>
      cls ? (
        <span key={`${index}-${i}`} className={cls}>
          {text}
        </span>
      ) : (
        text
      ),
    )
    if (index < lines.length - 1) nodes.push('\n')
    return nodes
  })
}
