# Theme token summary

- Background: `#0B1120`
- Surface: `#111827`
- Elevated surface: `#172033`
- Sidebar/background: `#0D1526`
- Border: `#25324A`; strong border `#33435F`
- Text: `#F8FAFC`; muted `#94A3B8`; faint `#64748B`
- Green: `#16A34A`; bright green `#4ADE80`; teal `#0D9488`
- Semantic: orange `#F97316`, yellow `#EAB308`, red `#EF4444`
- Font: Inter, ui-sans-serif, system-ui, sans-serif
- Radius: 4–12px; shadows use restrained navy-black depth
- Responsive breakpoints: 1100px and 760px

## Raw source — `src/app/globals.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@import './feature.css';

:root { --bg: #0b1120; --surface: #111827; --elevated: #172033; --border: #25324a; --border-strong: #33435f; --text: #f8fafc; --muted: #94a3b8; --faint: #64748b; --green: #16a34a; --green-soft: rgba(22,163,74,.12); --teal: #0d9488; --orange: #f97316; --yellow: #eab308; --red: #ef4444; --shadow: 0 14px 40px rgba(2,6,23,.22); }
* { box-sizing: border-box; } html { background: var(--bg); } body { margin: 0; background: var(--bg); color: var(--text); font-family: Inter, ui-sans-serif, system-ui, sans-serif; font-size: 13px; line-height: 1.5; } button, input, select, textarea { font: inherit; } a { color: inherit; text-decoration: none; }
```

The protected application has additional selectors in `src/app/globals.css` and
`src/app/feature.css`; the landing page will namespace new rules with
`.landing-*` to avoid altering dashboard behavior.
