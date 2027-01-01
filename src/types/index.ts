export type CursorState = 'default' | 'hover' | 'hidden'

export interface Service {
  id:       string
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
  name:    string
  type:    string
  desc:    string
  result:  string
  // Live site — the preview picture links to it.
  url?:    string
  // Screenshot or render shown for the project.
  image?:  string
  // Our own page telling the project's story.
  story?:  string
}

export interface TeamMember {
  id: string
  name: string
  // Shown in large type beside the portrait.
  firstName: string
  role: string
  line: string
  image: string
}

export interface ProcessStep {
  title: string
  promise: string
  highlight: string
}
