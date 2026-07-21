export const buttonBaseClass =
  'focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold transition-colors'

export const buttonVariantClasses = {
  primary: 'elevation-action bg-brand text-white hover:bg-brand-dark',
  secondary: 'border border-brand/20 bg-white text-brand-dark hover:border-brand/45 hover:bg-sky',
  light: 'bg-white text-brand-dark hover:bg-sky',
  text: 'text-brand hover:text-brand-dark',
} as const

export type ButtonVariant = keyof typeof buttonVariantClasses
