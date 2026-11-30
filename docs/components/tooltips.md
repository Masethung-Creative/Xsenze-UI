# Tooltips

Components › Overlays. Page with live previews: https://xsenze-ui.vercel.app/docs/components/tooltips.html

Use a tooltip to name an icon button or add a short hint. It shows on hover and on keyboard focus, and Escape hides it. Never put essential information or links in a tooltip: touch users may not see it.

> See also: Part of the [overlays family](https://xsenze-ui.vercel.app/docs/components/overlays.html#overlays--family): every overlay side by side.

```html
<button class="xz-btn xz-btn--icon" type="button" aria-label="Download invoice" data-xz-tooltip="Download invoice"><i data-xz-icon="download"></i></button>
<button class="xz-btn xz-btn--icon" type="button" aria-label="Print" data-xz-tooltip="Print" data-xz-tooltip-place="bottom"><i data-xz-icon="printer"></i></button>
<button class="xz-btn" type="button" data-xz-tooltip="Sends a payment link by SMS and email">Send reminder</button>
<span class="xz-small">GST <button class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" type="button" aria-label="About GST" data-xz-tooltip="18% GST is added at checkout"><i data-xz-icon="circle-help" data-size="sm"></i></button></span>
```

| Attribute | What it does |
| --- | --- |
| `data-xz-tooltip="Text"` | Tooltip text. Keep it under about eight words. |
| `data-xz-tooltip-place="bottom"` | Opens below. The default is above; it flips when there is no room. |

## Info link

A small round "i" under a picture or a hero that links somewhere, with a tooltip that says where. The link itself has the full name, so the tooltip only repeats it for people who point at it.

```html
<a class="xz-btn xz-btn--ghost xz-btn--icon xz-btn--sm" style="border-radius: 50%" href="getting-started.html" aria-label="Get started with Xsenze UI" data-xz-tooltip="Get started →"><i data-xz-icon="info" data-size="sm"></i></a>
```
