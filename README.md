# Dark Mode Toggle

A persistent dark/light theme toggle with system preference detection and no flash on load. Built with HTML, CSS and JavaScript. No libraries, works offline.

## File structure

```
11-dark-mode/
├── index.html   ← anti-flash script in <head>, toggle markup, demo content
├── style.css    ← light and dark tokens in :root / [data-theme="dark"]
└── script.js    ← toggle logic, localStorage read/write
```

## How to add dark mode to any element

Use CSS variables in your styles. Any element using `var(--color-*)` tokens will automatically switch when the `data-theme` attribute changes on `<html>`:

```css
.my-card {
  background: var(--color-surface);
  border:     1px solid var(--color-border);
  color:      var(--color-text);
}
```

For elements that need a different value than the variable provides, override in the dark block:

```css
[data-theme="dark"] .my-card {
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06);
}
```

## Change the color tokens

Edit the `:root` block in `style.css` for light mode values, and the `[data-theme="dark"]` block for dark mode overrides. You only need to add a token to the dark block if its value changes between themes.

## Browser support

All modern browsers. No polyfills needed.