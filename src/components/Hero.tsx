interface HeroProps {
  powered: boolean
  onToggle: () => void
}

export function Hero({ powered, onToggle }: HeroProps) {
  return (
    <section id="top" className="hero container">
      <div className="hero-copy">
        <div className="eyebrow eyebrow-accent">Open-source supply rail</div>
        <h1>Put power to your projects.</h1>
        <p className="lede">
          vcc.sh is the rail that open-source infrastructure tools hang off. The first one on it is
          unifi-operator, which lets you manage a UniFi network from Kubernetes.
        </p>
        <div className="actions">
          <a href="#install" className="button button-primary">
            Install unifi-operator
          </a>
          <a href="#projects" className="button button-secondary">
            See what's on the rail
          </a>
        </div>
      </div>

      <div className="rail panel">
        <div className="rail-head">
          <span>SUPPLY RAIL</span>
          <span className="rail-state">{powered ? 'LIVE' : 'OFF'}</span>
        </div>
        <div className="rail-reading">
          <span className="rail-volts">{powered ? '3.30' : '0.00'}</span>
          <span className="rail-unit">V</span>
        </div>
        <div className="rail-line">
          <span>VCC</span>
          <span className="rail-trace" aria-hidden="true" />
          <span className="led" aria-hidden="true" />
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={powered}
          className="rail-switch"
          onClick={onToggle}
        >
          <span>Power the rail</span>
          <span className="rail-track" aria-hidden="true">
            <span className="rail-knob" />
          </span>
        </button>
        <p className="fineprint">Flip it. Everything on this page draws from the same rail.</p>
      </div>
    </section>
  )
}
