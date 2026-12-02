# Globe

Effects › Maps and globes. Page with live previews: https://xsenze-ui.vercel.app/docs/effects/globe.html

A sphere of dots that turns slowly, with a pin for each place, for "where our students are" or where the offices are. Drag it to turn it.

```html
<div data-xz-globe style="width: 100%">
  <ul class="xz-globe__places" aria-label="Where our alumni work">
    <li data-lat="12.97" data-lon="77.59">Bengaluru</li>
    <li data-lat="18.52" data-lon="73.86">Pune</li>
    <li data-lat="22.57" data-lon="88.36">Kolkata</li>
    <li data-lat="25.2" data-lon="55.27">Dubai</li>
    <li data-lat="1.35" data-lon="103.82">Singapore</li>
    <li data-lat="51.51" data-lon="-0.13">London</li>
  </ul>
</div>
```

| Class or attribute | Use |
| --- | --- |
| `data-xz-globe` | On the holder. |
| `xz-globe__places` | The list of places, which stays under the globe as its text version. |
| `data-lat, data-lon` | On each place: latitude and longitude in degrees. |
| `--xz-globe-size` | Width of the globe (18rem). |

The globe is a picture for the eye only; the list says the same thing. It turns only while on screen, and stands still with less motion.
