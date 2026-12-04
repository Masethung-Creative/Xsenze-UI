# Address

Forms › India. Needs xsenze-india.min.css and xsenze-india.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/forms/address.html

An Indian address that fills in its town, district and state from the PIN code, and offers the post offices of that PIN for the locality. It asks your own address for the answer, so you choose the source; fields the person has typed in are never changed. Without the script, or a source, every field is typed as usual.

```html
<fieldset class="xz-address" data-xz-address data-xz-pin-url="media/pin/{pin}.json" style="max-width: 40rem">
  <legend>Delivery address</legend>
  <div class="xz-field xz-address__wide">
    <label class="xz-label" for="ad-line">House, building and street</label>
    <input class="xz-input" id="ad-line" name="line1" autocomplete="address-line1">
  </div>
  <div class="xz-field">
    <label class="xz-label" for="ad-pin">PIN code</label>
    <input class="xz-input" id="ad-pin" name="pin" data-xz-id="pin" data-xz-address-field="pin" autocomplete="postal-code" aria-describedby="ad-pin-help">
    <p class="xz-help" id="ad-pin-help">Try 560034, 600017 or 110001.</p>
  </div>
  <div class="xz-field">
    <label class="xz-label" for="ad-locality">Locality</label>
    <input class="xz-input" id="ad-locality" name="locality" data-xz-address-field="locality" autocomplete="address-line2">
  </div>
  <div class="xz-field">
    <label class="xz-label" for="ad-city">Town or city</label>
    <input class="xz-input" id="ad-city" name="city" data-xz-address-field="city" autocomplete="address-level2">
  </div>
  <div class="xz-field">
    <label class="xz-label" for="ad-district">District</label>
    <input class="xz-input" id="ad-district" name="district" data-xz-address-field="district">
  </div>
  <div class="xz-field">
    <label class="xz-label" for="ad-state">State</label>
    <select class="xz-select" id="ad-state" name="state" data-xz-states data-xz-address-field="state" autocomplete="address-level1"><option value="">Choose a state</option></select>
  </div>
</fieldset>
```

| Class or attribute | What it does |
| --- | --- |
| `xz-address` + `data-xz-address` | On a `fieldset` with a `legend`. Fields sit side by side where there is room; `xz-address__wide` takes a whole row. |
| `data-xz-pin-url="/api/pin/{pin}"` | Your address for the lookup. It may answer in the India Post format, `[{ PostOffice: [{ Name, Block, District, State }] }]`, or plainly: `{ places, city, district, state }`. |
| `data-xz-address-field` | `pin`, `locality`, `city`, `district` and `state`. The state may be a `select[data-xz-states]`. Give each field its `autocomplete` so browsers can fill it too. |
| The status line | Made under the PIN field with `xz-address__status`: what was found, or that the PIN was not found. The fieldset has `aria-busy` while it looks. |
| `xz:address` | Fires with `pin`, `found`, and the `places`, `city`, `district` and `state` found. |
