import type { EmblaOptionsType } from 'embla-carousel'

export const EMBLA_OPTIONS: EmblaOptionsType = {
  align: 'start',
  containScroll: 'trimSnaps',
  loop: false,
  watchDrag: (_, evt) => {
    const target =
      evt.target instanceof Element
        ? evt.target
        : evt.target instanceof Node
          ? evt.target.parentElement
          : null
    return !target?.closest('[data-nested-carousel], .carousel-container')
  },
}
