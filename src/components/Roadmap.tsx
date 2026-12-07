// Bracketed entries are placeholders carried over from the design.
const TAPS = [
  { tag: 'TAP 02', title: '[NEXT PROJECT]', body: '[One line on what it does]' },
  { tag: 'TAP 03', title: '[NEXT PROJECT]', body: '[One line on what it does]' },
  {
    tag: 'OPEN TAP',
    title: 'Yours?',
    body: 'Issues and pull requests are welcome on every project.',
  },
]

export function Roadmap() {
  return (
    <section className="band">
      <div className="container band-inner">
        <div className="section-head">
          <div className="eyebrow">02 / NEXT ON THE RAIL</div>
          <h2 className="h2-small">More taps coming.</h2>
        </div>
        <div className="taps">
          {TAPS.map((tap) => (
            <div key={tap.tag} className="tap">
              <div className="tap-tag">{tap.tag}</div>
              <div className="tap-title">{tap.title}</div>
              <div className="tap-body">{tap.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
