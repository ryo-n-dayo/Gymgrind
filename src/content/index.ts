import type { Locale } from '@/i18n'
import { en } from './en'
import { ja } from './ja'
import type { Content } from './types'

export type { Content, Section } from './types'

export const supportEmail = 'ryo.n.dayo2026@gmail.com'

export const content: Record<Locale, Content> = { ja, en }
