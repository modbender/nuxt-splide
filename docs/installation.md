---
title: Installation
description: Install Nuxt Splide, register it in nuxt.config, and pick a theme so the slider components are auto-imported and styled.
sidebar:
  order: 2
---

Getting Nuxt Splide running takes one step: add the module. Choosing a theme is optional — it defaults to `default`.

## 1. Add the module

The quickest way is the Nuxt CLI, which installs the package and adds it to your `nuxt.config` for you:

```bash
npx nuxi@latest module add nuxt-splide
```

### Manual install

If you'd rather install it by hand, add the package with your preferred package manager:

```bash
# pnpm
pnpm add -D nuxt-splide
```

```bash
# npm
npm install --save-dev nuxt-splide
```

```bash
# yarn
yarn add --dev nuxt-splide
```

Then add `'nuxt-splide'` to the `modules` array in `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  modules: ['nuxt-splide'],
})
```

## 2. Pick a theme (optional)

Set a theme under the `splide` key. The module loads the matching stylesheet automatically — you never import CSS yourself:

```ts
export default defineNuxtConfig({
  modules: ['nuxt-splide'],
  splide: {
    theme: 'default',
  },
})
```

| Theme | Description |
| --- | --- |
| `default` | Default theme (the default if you set nothing). |
| `skyblue` | Light blue theme. |
| `sea-green` | Green theme. |
| `core` | Unstyled — only the essential layout CSS, so you can style it entirely yourself. |

See [Configuration](/nuxt-splide/configuration/) for more on themes and the unstyled `core` option.

## What you get

Once the module is registered, three components are auto-imported across your app — no `import` statement and no manual component registration:

- `<Splide>` — the slider root, which takes the `options` prop.
- `<SplideSlide>` — wraps each slide.
- `<SplideTrack>` — an optional explicit track element, for custom arrow/pagination placement (see [Usage](/nuxt-splide/usage/)).

:::tip
The components come from the official [`@splidejs/vue-splide`](https://splidejs.com/integration/vue-splide/) integration, so any example from the Splide Vue docs works here — just drop the manual imports, since Nuxt Splide auto-imports the components for you.
:::

## Next steps

- [Usage](/nuxt-splide/usage/) — build your first slider with options and events.
- [Configuration](/nuxt-splide/configuration/) — themes and the `splide` config key.
