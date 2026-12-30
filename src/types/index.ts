export type CursorState = 'default' | 'hover' | 'cta' | 'drag'

export type ChapterID = 'hero' | 'about' | 'services' | 'work' | 'team' | 'process' | 'pricing' | 'cta'

export interface Service {
  id:       string
  number:   string
  icon:     string
  name:     string
  tagline:  string
  desc:     string
  helps:    string[]
  works:    { name: string; badge: string; desc: string; result: string }[]
  forYou:   string[]
  stack:    string[]
  url?:     string
}

export interface Project {
  id:      string
  number:  string
  name:    string
  type:    string
  desc:    string
  result:  string
  tags:    string[]
  facts:   { label: string; value: string }[]
  // Live site — the preview picture links to it.
  url?:    string
  // Screenshot or render shown for the project.
  image?:  string
  // Silent scroll-through recording of the live site; plays over the image.
  video?:  string
  links?:  { label: string; href: string }[]
  // Our own page telling the project's story.
  story?:  string
}

export interface TeamMember {
  id: string
  initials: string
  name: string
  role: string
  skills: string[]
  bio: string
  expertise: string[]
  accent: string
  image?: string
}

export interface ProcessStep {
  number: string
  title: string
  promise: string
  desc: string
  details: string[]
}
