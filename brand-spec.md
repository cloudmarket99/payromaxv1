# Payro / PayroMAX Brand Spec

Source:
- Content brief: `mq2ilc5a-페이로-클로드1.txt`
- Site capture: `assets/brand/payro-home.html`
- Logo asset: `assets/brand/payro_logo-1.png`
- Extracted CSS colors: `#fff`, `#6ec1e4`, `#0274be`, `#303865`, `#54595f`, `#808285`
- Dominant logo samples: `#30A040`, `#00A0C0`, `#E0C010`

## Tokens

```css
:root {
  --bg:      oklch(98% 0.006 230);
  --surface: oklch(100% 0 0);
  --fg:      oklch(21% 0.026 245);
  --muted:   oklch(51% 0.024 245);
  --border:  oklch(89% 0.010 245);
  --accent:  oklch(61% 0.165 145);

  --font-display: 'Pretendard', 'Noto Sans KR', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-body:    'Pretendard', 'Noto Sans KR', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-mono:    'JetBrains Mono', 'SFMono-Regular', ui-monospace, Menlo, monospace;
}
```

## Layout Posture

- Use a clean financial-service product canvas: white surfaces, navy text, Payro green accent, and small blue support cues.
- Keep cards practical and low-radius, with 1px borders and very subtle elevation only around primary conversion modules.
- Prioritize conversion clarity: sticky contact bar, phone/email CTAs, industry-fit proof, and a visible 5-step rollout path.
- Treat the terminal as the product object: show integrated channels, approval states, DCC/tax-refund modules, and staff-facing flow.
- Avoid decorative warm gradients and generic feature rows; every module should connect to a payment channel, industry, or installation step.
