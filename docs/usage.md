---
title: Usage
description: Build sliders with the auto-imported Splide, SplideSlide, and SplideTrack components — the options prop, Splide events, and custom track structure.
sidebar:
  order: 3
---

Everything happens through three auto-imported components. You never import them — registering the module is enough.

| Component | Role |
| --- | --- |
| `<Splide>` | The slider root. Takes the `options` prop and emits Splide events. |
| `<SplideSlide>` | Wraps a single slide. Put one per item. |
| `<SplideTrack>` | An optional explicit track, used when you want to place arrows, pagination, or other controls yourself. |

## Your first slider

A slider is a `<Splide>` containing one `<SplideSlide>` per item:

```vue
<template>
  <Splide :options="{ rewind: true, perPage: 1 }" aria-label="My slider">
    <SplideSlide>
      <img src="/image-1.jpg" alt="Slide 1">
    </SplideSlide>
    <SplideSlide>
      <img src="/image-2.jpg" alt="Slide 2">
    </SplideSlide>
    <SplideSlide>
      <img src="/image-3.jpg" alt="Slide 3">
    </SplideSlide>
  </Splide>
</template>
```

:::tip
Always give `<Splide>` an `aria-label` (or `aria-labelledby`) describing the slider. Splide adds the necessary ARIA roles for you, but the label is what screen-reader users hear.
:::

## The `options` prop

All of the slider's behavior comes from the `options` object passed to `<Splide>`. It accepts the [full Splide options set](https://splidejs.com/guides/options/) — type, layout, autoplay, breakpoints, and more.

```vue
<template>
  <Splide
    :options="{
      type: 'loop',
      perPage: 3,
      perMove: 1,
      gap: '1rem',
      pagination: true,
      arrows: true,
    }"
    aria-label="Featured products"
  >
    <SplideSlide v-for="product in products" :key="product.id">
      <img :src="product.image" :alt="product.name">
    </SplideSlide>
  </Splide>
</template>

<script setup lang="ts">
const products = [
  { id: 1, name: 'One', image: '/p1.jpg' },
  { id: 2, name: 'Two', image: '/p2.jpg' },
  { id: 3, name: 'Three', image: '/p3.jpg' },
]
</script>
```

The `options` prop is **reactive** — update the bound object and the slider re-applies the new options without remounting:

```vue
<template>
  <Splide :options="options" aria-label="Responsive gallery">
    <SplideSlide v-for="n in 6" :key="n">
      <img :src="`/img-${n}.jpg`" :alt="`Image ${n}`">
    </SplideSlide>
  </Splide>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const options = ref({ perPage: 3, gap: '1rem' })

// Later — the slider updates live:
// options.value = { ...options.value, perPage: 1 }
</script>
```

A few of the most common options:

| Option | Type | Description |
| --- | --- | --- |
| `type` | `'slide' \| 'loop' \| 'fade'` | Carousel mode. `'loop'` cycles infinitely; `'fade'` cross-fades single slides. |
| `perPage` | `number` | How many slides are visible at once. |
| `perMove` | `number` | How many slides advance per navigation. |
| `gap` | `string \| number` | Space between slides (e.g. `'1rem'`). |
| `rewind` | `boolean` | Go back to the start when reaching the end (for `'slide'` type). |
| `autoplay` | `boolean` | Start autoplay on mount. |
| `pagination` | `boolean` | Show the pagination dots. |
| `arrows` | `boolean` | Show the prev/next arrows. |
| `direction` | `'ltr' \| 'rtl' \| 'ttb'` | Slide direction, including right-to-left and vertical (`'ttb'`). |
| `breakpoints` | `object` | Per-width option overrides, e.g. `{ 640: { perPage: 1 } }`. |

See the [full options reference](https://splidejs.com/guides/options/) for everything else.

## Listening to events

Splide events are bound on `<Splide>` with the `@splide:<event>` syntax. The handler receives the Splide instance (plus event-specific arguments):

```vue
<template>
  <Splide
    :options="{ type: 'loop' }"
    aria-label="Tracked slider"
    @splide:moved="onMoved"
  >
    <SplideSlide v-for="n in 4" :key="n">
      <img :src="`/img-${n}.jpg`" :alt="`Image ${n}`">
    </SplideSlide>
  </Splide>
</template>

<script setup lang="ts">
function onMoved(splide: unknown, newIndex: number, prevIndex: number) {
  console.log(`Moved from slide ${prevIndex} to ${newIndex}`)
}
</script>
```

Every Splide event is available this way — `@splide:mounted`, `@splide:moved`, `@splide:active`, `@splide:click`, and the rest. See the [Splide events list](https://splidejs.com/guides/events/).

## Custom structure with `<SplideTrack>`

By default `<Splide>` renders its own track. To place arrows, pagination, or a progress bar exactly where you want them, set `:has-track="false"` and provide an explicit `<SplideTrack>`:

```vue
<template>
  <Splide :has-track="false" :options="{ type: 'loop' }" aria-label="Custom controls">
    <SplideTrack>
      <SplideSlide v-for="n in 4" :key="n">
        <img :src="`/img-${n}.jpg`" :alt="`Image ${n}`">
      </SplideSlide>
    </SplideTrack>

    <div class="splide__arrows">
      <button class="splide__arrow splide__arrow--prev">Prev</button>
      <button class="splide__arrow splide__arrow--next">Next</button>
    </div>
  </Splide>
</template>
```

:::caution
`<SplideTrack>` is only needed with `:has-track="false"`. With the default (`has-track` on), Splide renders the track itself — wrapping slides in `<SplideTrack>` then would double it up. Use one approach or the other.
:::

## Next steps

- [Configuration](/nuxt-splide/configuration/) — themes and the `splide` config key.
- [Examples](/nuxt-splide/examples/basic/) — copy-paste, end-to-end recipes.
