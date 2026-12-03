import { generatePath } from 'react-router'

/** Every client-side route path in the app. Use these instead of string literals. */
export const paths = {
  home: '/',
  reels: '/reels',
  signup: '/signup',
  verify: '/verify',
  login: '/login',
  upload: '/upload',
  uploadDetails: '/upload/details',
  uploadPosting: '/upload/posting',
  profile: '/profile',
  friends: '/friends',
  blend: '/blend',
  blendDetail: '/blend/:id',
  notFound: '*',
} as const

export type AppPath = (typeof paths)[keyof typeof paths]

/** Builds the URL for a single blend, e.g. `/blend/abc123`. */
export const blendDetailPath = (id: string) => generatePath(paths.blendDetail, { id })
