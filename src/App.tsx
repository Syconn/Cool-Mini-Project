import { useMemo, useState, type CSSProperties } from 'react'
import './App.css'

type SaberPart = {
  name: string
  styleClass: string
}

const emitters: SaberPart[] = [
  { name: 'Knight Emitter', styleClass: 'emitter-knight' },
  { name: 'Raptor Emitter', styleClass: 'emitter-raptor' },
  { name: 'Ancient Emitter', styleClass: 'emitter-ancient' },
]

const switches: SaberPart[] = [
  { name: 'Arc Switch', styleClass: 'switch-arc' },
  { name: 'Pulse Switch', styleClass: 'switch-pulse' },
  { name: 'Crystal Switch', styleClass: 'switch-crystal' },
]

const hilts: SaberPart[] = [
  { name: 'Forge Hilt', styleClass: 'hilt-forge' },
  { name: 'Shadow Hilt', styleClass: 'hilt-shadow' },
  { name: 'Solar Hilt', styleClass: 'hilt-solar' },
]

const pommels: SaberPart[] = [
  { name: 'Stability Pommel', styleClass: 'pommel-stability' },
  { name: 'Echo Pommel', styleClass: 'pommel-echo' },
  { name: 'Cyclone Pommel', styleClass: 'pommel-cyclone' },
]

const addonOptions = [
  { key: 'vent', label: 'Side Vents' },
  { key: 'claw', label: 'Emitter Claw' },
  { key: 'ring', label: 'Dueling Ring' },
] as const

function App() {
  const [emitterIndex, setEmitterIndex] = useState(0)
  const [switchIndex, setSwitchIndex] = useState(0)
  const [hiltIndex, setHiltIndex] = useState(0)
  const [pommelIndex, setPommelIndex] = useState(0)
  const [segmentCount, setSegmentCount] = useState(1)
  const [bladeColor, setBladeColor] = useState('#00f0ff')
  const [doubleSided, setDoubleSided] = useState(false)
  const [addons, setAddons] = useState<string[]>(['vent'])

  const currentEmitter = emitters[emitterIndex]
  const currentSwitch = switches[switchIndex]
  const currentHilt = hilts[hiltIndex]
  const currentPommel = pommels[pommelIndex]

  const saberName = useMemo(() => {
    const styleBits = [currentEmitter.name, currentSwitch.name, currentHilt.name, currentPommel.name]
    const addonBits = addonOptions
      .filter((option) => addons.includes(option.key))
      .map((option) => option.label)

    return [...styleBits, ...addonBits].join(' • ')
  }, [addons, currentEmitter.name, currentHilt.name, currentPommel.name, currentSwitch.name])

  const bladeStyle = { '--blade-color': bladeColor } as CSSProperties

  const toggleAddon = (key: string) => {
    setAddons((previousAddons) =>
      previousAddons.includes(key)
        ? previousAddons.filter((existingAddon) => existingAddon !== key)
        : [...previousAddons, key],
    )
  }

  return (
    <main className="builder-page">
      <header className="hero">
        <p className="hero-kicker">SUPER COOL CUSTOM BUILDER</p>
        <h1>Forge Your Lightsaber</h1>
        <p className="hero-copy">
          Combine parts, stack extra grip segments, add attachments, and ignite a double-sided build.
        </p>
      </header>

      <section className="builder-grid">
        <div className="panel">
          <h2>Build Controls</h2>
          <label>
            Emitter
            <select value={emitterIndex} onChange={(event) => setEmitterIndex(Number(event.target.value))}>
              {emitters.map((option, index) => (
                <option key={option.name} value={index}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Switch
            <select value={switchIndex} onChange={(event) => setSwitchIndex(Number(event.target.value))}>
              {switches.map((option, index) => (
                <option key={option.name} value={index}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Hilt
            <select value={hiltIndex} onChange={(event) => setHiltIndex(Number(event.target.value))}>
              {hilts.map((option, index) => (
                <option key={option.name} value={index}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Pommel
            <select value={pommelIndex} onChange={(event) => setPommelIndex(Number(event.target.value))}>
              {pommels.map((option, index) => (
                <option key={option.name} value={index}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Extra Grip Segments: {segmentCount}
            <input
              type="range"
              min={1}
              max={4}
              value={segmentCount}
              onChange={(event) => setSegmentCount(Number(event.target.value))}
            />
          </label>
          <label>
            Blade Color
            <input type="color" value={bladeColor} onChange={(event) => setBladeColor(event.target.value)} />
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={doubleSided}
              onChange={(event) => setDoubleSided(event.target.checked)}
            />
            Enable double-sided blades
          </label>
          <fieldset>
            <legend>Add-ons</legend>
            {addonOptions.map((option) => (
              <label key={option.key} className="checkbox">
                <input
                  type="checkbox"
                  checked={addons.includes(option.key)}
                  onChange={() => toggleAddon(option.key)}
                />
                {option.label}
              </label>
            ))}
          </fieldset>
        </div>

        <div className="panel preview-panel">
          <h2>Live Preview</h2>
          <div className="saber-stage">
            {doubleSided && <div className="blade blade-top" style={bladeStyle} />}
            <div className="saber-handle">
              <div className={`part emitter ${currentEmitter.styleClass}`} />
              {Array.from({ length: segmentCount }).map((_, index) => (
                <div key={index} className={`part hilt ${currentHilt.styleClass}`} />
              ))}
              <div className={`part switch ${currentSwitch.styleClass}`} />
              <div className={`part pommel ${currentPommel.styleClass}`} />
              {addons.includes('vent') && <div className="addon vent" />}
              {addons.includes('claw') && <div className="addon claw" />}
              {addons.includes('ring') && <div className="addon ring" />}
            </div>
            <div className="blade blade-bottom" style={bladeStyle} />
          </div>

          <div className="summary">
            <h3>Current Build</h3>
            <p>{saberName}</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
