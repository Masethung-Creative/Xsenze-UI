# Prompt link

Components › Actions. Needs xsenze-fx.min.css and xsenze-fx.min.js as well as the main files. Page with live previews: https://xsenze-ui.vercel.app/docs/components/prompt-link.html

> See also: A style of the [link](https://xsenze-ui.vercel.app/docs/components/links.html): the other link styles are there.

A link with a ">" before it, like a line in a terminal. The mark steps forward when the pointer is on the link or it has focus. In right-to-left pages it turns into "<" and steps the other way.

```html
<a class="xz-link--prompt" href="#prompt-link">Learn more</a>
<a class="xz-link--prompt" href="#prompt-link">Read the case study</a>
```

## A row of prompt links

```html
<ul class="xz-prompts" aria-label="Elsewhere">
  <li><a class="xz-link--prompt" href="#prompt-link--row">Mail</a></li>
  <li><a class="xz-link--prompt" href="#prompt-link--row">GitHub</a></li>
  <li><a class="xz-link--prompt" href="#prompt-link--row">LinkedIn</a></li>
  <li><a class="xz-link--prompt" href="#prompt-link--row">Instagram</a></li>
</ul>
```
