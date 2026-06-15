export type SplideThemes = 'default' | 'skyblue' | 'sea-green' | 'core'

export interface ModuleOptions {
  /**
   * Splide slider theme stylesheet to load.
   *
   * @default 'default'
   */
  theme: SplideThemes
}

declare module 'nuxt-splide' {
  interface NuxtConfig {
    splide?: ModuleOptions
  }

  interface NuxtOptions {
    splide?: ModuleOptions
  }
}
