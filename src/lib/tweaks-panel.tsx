import { useState } from 'react';

// ── Types ────────────────────────────────────────────────────────────────────

export interface Tweaks {
  campaignStyle: string;
  discoverState: string;
  returningUser: boolean;
  showApiHub: boolean;
  heroAccent: string;
}

// ── Hook ─────────────────────────────────────────────────────────────────────

export function useTweaks(
  defaults: Tweaks
): [Tweaks, (key: keyof Tweaks, value: Tweaks[keyof Tweaks]) => void] {
  const [tweaks, setTweaks] = useState<Tweaks>(defaults);
  const setTweak = (key: keyof Tweaks, value: Tweaks[keyof Tweaks]) => {
    setTweaks(prev => ({ ...prev, [key]: value }));
  };
  return [tweaks, setTweak];
}

// ── Panel shell ───────────────────────────────────────────────────────────────

interface TweaksPanelProps {
  title: string;
  children: React.ReactNode;
}

export function TweaksPanel({ title, children }: TweaksPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 16,
        right: 16,
        zIndex: 9999,
        fontFamily: 'monospace',
        fontSize: 12,
      }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          background: '#1f1f23',
          color: '#e5e5ea',
          border: '1px solid #3a3a3f',
          borderRadius: 6,
          padding: '6px 12px',
          cursor: 'pointer',
          marginBottom: open ? 4 : 0,
        }}
      >
        {open ? '✕ Close' : `⚙ ${title}`}
      </button>
      {open && (
        <div
          style={{
            background: '#1f1f23',
            border: '1px solid #3a3a3f',
            borderRadius: 8,
            padding: 16,
            minWidth: 220,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

// ── Section label ─────────────────────────────────────────────────────────────

interface TweakSectionProps {
  label: string;
}

export function TweakSection({ label }: TweakSectionProps) {
  return (
    <div
      style={{
        color: '#888',
        fontSize: 10,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginTop: 4,
        borderTop: '1px solid #3a3a3f',
        paddingTop: 8,
      }}
    >
      {label}
    </div>
  );
}

// ── Toggle ────────────────────────────────────────────────────────────────────

interface TweakToggleProps {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}

export function TweakToggle({ label, value, onChange }: TweakToggleProps) {
  return (
    <label
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: '#e5e5ea',
        cursor: 'pointer',
        gap: 8,
      }}
    >
      <span>{label}</span>
      <input
        type="checkbox"
        checked={value}
        onChange={e => onChange(e.target.checked)}
      />
    </label>
  );
}

// ── Radio ─────────────────────────────────────────────────────────────────────

interface TweakRadioProps {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}

export function TweakRadio({ label, value, options, onChange }: TweakRadioProps) {
  return (
    <div style={{ color: '#e5e5ea' }}>
      <div style={{ marginBottom: 4 }}>{label}</div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {options.map(opt => (
          <label
            key={opt}
            style={{
              cursor: 'pointer',
              padding: '2px 8px',
              borderRadius: 4,
              border: '1px solid',
              borderColor: value === opt ? '#6E54FF' : '#3a3a3f',
              background: value === opt ? '#2d2550' : 'transparent',
            }}
          >
            <input
              type="radio"
              name={label}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              style={{ display: 'none' }}
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

// ── Color picker ──────────────────────────────────────────────────────────────

interface TweakColorProps {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}

export function TweakColor({ label, value, options, onChange }: TweakColorProps) {
  const swatches: Record<string, string> = {
    purple: '#6E54FF',
    ink: '#1F1F23',
    green: '#16A34A',
  };

  return (
    <div style={{ color: '#e5e5ea' }}>
      <div style={{ marginBottom: 4 }}>{label}</div>
      <div style={{ display: 'flex', gap: 6 }}>
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            title={opt}
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: swatches[opt] ?? opt,
              border: value === opt ? '2px solid white' : '2px solid transparent',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
    </div>
  );
}
