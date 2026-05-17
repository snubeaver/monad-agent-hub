/* Tweaks panel for the Agent page.
   Reads the EDITMODE JSON block in index.html and applies tweaks by
   toggling data-* attributes on <body> (CSS does the rest). */

(function () {
  const root = document.createElement('div');
  document.body.appendChild(root);

  // Defaults come from the EDITMODE block in index.html
  const DEFAULTS = window.__TWEAKS || {
    campaignStyle: 'rich',
    discoverState: 'populated',
    returningUser: false,
    showApiHub: true,
    heroAccent: 'purple'
  };

  function apply(t) {
    document.body.dataset.campaignStyle = t.campaignStyle;
    document.body.dataset.discoverState = t.discoverState;
    document.body.dataset.returning = String(t.returningUser);
    // toggle api hub visibility
    const api = document.getElementById('api-hub');
    if (api) api.style.display = t.showApiHub ? '' : 'none';
    // hero accent color
    const accents = {
      purple: '#6E54FF',
      ink:    '#1F1F23',
      green:  '#16A34A'
    };
    const c = accents[t.heroAccent] || accents.purple;
    const accentEl = document.querySelector('.hero-title .accent');
    if (accentEl) accentEl.style.color = c;
  }

  function App() {
    const [t, setTweak] = useTweaks(DEFAULTS);
    React.useEffect(() => { apply(t); }, [t]);

    return (
      <TweaksPanel title="Tweaks">
        <TweakSection label="Onboarding hero" />
        <TweakColor
          label="Accent color"
          value={t.heroAccent}
          options={['purple', 'ink', 'green']}
          onChange={(v) => setTweak('heroAccent', v)}
        />
        <TweakToggle
          label="Returning user state"
          value={t.returningUser}
          onChange={(v) => setTweak('returningUser', v)}
        />

        <TweakSection label="Campaigns" />
        <TweakRadio
          label="Card layout"
          value={t.campaignStyle}
          options={['rich', 'featured', 'restrained']}
          onChange={(v) => setTweak('campaignStyle', v)}
        />

        <TweakSection label="Discovery" />
        <TweakRadio
          label="State"
          value={t.discoverState}
          options={['populated', 'sparse', 'empty']}
          onChange={(v) => setTweak('discoverState', v)}
        />

        <TweakSection label="API Hub" />
        <TweakToggle
          label="Show section"
          value={t.showApiHub}
          onChange={(v) => setTweak('showApiHub', v)}
        />
      </TweaksPanel>
    );
  }

  ReactDOM.createRoot(root).render(<App />);
})();
