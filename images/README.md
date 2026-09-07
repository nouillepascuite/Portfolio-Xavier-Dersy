# Images

Drop project image files here (PNG/JPG). To use one, tell me which file goes
in which slot, or set it yourself by adding a `src` attribute to that slot's
`<image-slot>` tag in `index.html`:

```html
<image-slot id="proj-2" shape="rect" fit="cover" placeholder="project 02"
  src="images/your-file.png"></image-slot>
```

Slot order in `index.html` (3 columns, 2 rows), top-left to bottom-right:

| proj-1 | proj-2 | proj-3 |
|--------|--------|--------|
| proj-4 | proj-5 | proj-6 |

No `credit`/`credit-href` needed for local files — those are only required
for Unsplash-hosted URLs.
