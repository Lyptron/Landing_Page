import React from 'react'

interface TechIconProps {
  name: string
  className?: string
  size?: number
  showLabel?: boolean
  labelClassName?: string
}

/**
 * Normalizes tech name strings (e.g. "Next.js 15" -> "nextjs", "Supabase (Postgres + RLS)" -> "supabase")
 */
export function normalizeTechName(name: string): string {
  const clean = name.toLowerCase().trim()
  if (clean.includes('next')) return 'nextjs'
  if (clean.includes('react native')) return 'react-native'
  if (clean.includes('react')) return 'react'
  if (clean.includes('typescript') || clean === 'ts') return 'typescript'
  if (clean.includes('tailwind')) return 'tailwind'
  if (clean.includes('supabase')) return 'supabase'
  if (clean.includes('vercel')) return 'vercel'
  if (clean.includes('three')) return 'threejs'
  if (clean.includes('openai') || clean.includes('gpt')) return 'openai'
  if (clean.includes('python')) return 'python'
  if (clean.includes('fastapi')) return 'fastapi'
  if (clean.includes('langchain')) return 'langchain'
  if (clean.includes('postgres')) return 'postgresql'
  if (clean.includes('redis')) return 'redis'
  if (clean.includes('node')) return 'nodejs'
  if (clean.includes('figma')) return 'figma'
  if (clean.includes('aws')) return 'aws'
  if (clean.includes('docker')) return 'docker'
  if (clean.includes('kubernetes')) return 'kubernetes'
  if (clean.includes('terraform')) return 'terraform'
  if (clean.includes('expo')) return 'expo'
  if (clean.includes('graphql')) return 'graphql'
  if (clean.includes('pinecone')) return 'pinecone'
  if (clean.includes('swift')) return 'swift'
  if (clean.includes('kotlin')) return 'kotlin'
  if (clean.includes('firebase')) return 'firebase'
  if (clean.includes('github')) return 'github'
  if (clean.includes('datadog')) return 'datadog'
  if (clean.includes('framer') || clean.includes('motion')) return 'framer'
  if (clean.includes('gsap')) return 'gsap'
  if (clean.includes('seo') || clean.includes('semrush') || clean.includes('ahrefs')) return 'seo'
  if (clean.includes('notion')) return 'notion'
  if (clean.includes('google')) return 'google'
  if (clean.includes('fly.io') || clean.includes('fly')) return 'flyio'
  return clean
}

export default function TechIcon({
  name,
  className = '',
  size = 16,
  showLabel = false,
  labelClassName = '',
}: TechIconProps) {
  const key = normalizeTechName(name)

  const renderIcon = () => {
    switch (key) {
      case 'nextjs':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 180 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <mask
              id="mask0_next"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="180"
              height="180"
              style={{ maskType: 'alpha' }}
            >
              <circle cx="90" cy="90" r="90" fill="black" />
            </mask>
            <g mask="url(#mask0_next)">
              <circle cx="90" cy="90" r="90" fill="black" />
              <path
                d="M149.508 157.438L69.1478 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.137 149.508 157.438Z"
                fill="url(#paint0_linear_next)"
              />
              <rect
                x="115"
                y="54"
                width="12"
                height="72"
                fill="url(#paint1_linear_next)"
              />
            </g>
            <defs>
              <linearGradient
                id="paint0_linear_next"
                x1="109"
                y1="116.5"
                x2="144.5"
                y2="160.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="paint1_linear_next"
                x1="121"
                y1="54"
                x2="120.799"
                y2="106.875"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="white" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        )

      case 'react':
      case 'react-native':
        return (
          <svg
            width={size}
            height={size * 0.9}
            viewBox="-11.5 -10.23174 23 20.46348"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <circle cx="0" cy="0" r="2.05" fill="#58C4DC" />
            <g stroke="#58C4DC" strokeWidth="1" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        )

      case 'typescript':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 128 128"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <rect width="128" height="128" rx="18" fill="#3178C6" />
            <path
              d="M78.5 73.5C78.5 69.5 81 67.5 86.5 67.5C90.5 67.5 94.5 69 98 71.5V59C94 57.5 89.5 57 85 57C72 57 64 64 64 74.5C64 85.5 71.5 90 81.5 94C89 97 91.5 99.5 91.5 103.5C91.5 108 87.5 110.5 82 110.5C76 110.5 70.5 108 66 104V117.5C71 120 77 121 82.5 121C96.5 121 106 113.5 106 102.5C106 91 98 86.5 88.5 82.5C81.5 79.5 78.5 77 78.5 73.5ZM43 47H18V58.5H30.5V120H45V58.5H57.5V47H43Z"
              fill="white"
            />
          </svg>
        )

      case 'tailwind':
        return (
          <svg
            width={size * 1.5}
            height={size * 0.9}
            viewBox="0 0 54 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
              fill="#38BDF8"
            />
          </svg>
        )

      case 'supabase':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M12.1386 2.3838C12.3392 2.1158 12.7663 2.22272 12.8093 2.55171L14.2818 13.8213C14.3312 14.1998 13.9877 14.4984 13.6231 14.3941L4.85199 11.8841C4.52488 11.7905 4.41775 11.3636 4.68536 11.1629L12.1386 2.3838Z"
              fill="#3ECF8E"
            />
            <path
              d="M11.8614 21.6162C11.6608 21.8842 11.2337 21.7773 11.1907 21.4483L9.71822 10.1787C9.66879 9.80016 10.0123 9.50156 10.3769 9.60589L19.148 12.1159C19.4751 12.2095 19.5822 12.6364 19.3146 12.8371L11.8614 21.6162Z"
              fill="#3ECF8E"
            />
          </svg>
        )

      case 'vercel':
        return (
          <svg
            width={size}
            height={size * 0.86}
            viewBox="0 0 76 65"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="white" />
          </svg>
        )

      case 'threejs':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M3.24 18.51L12 3.34l8.76 15.17H3.24zm1.73-1h14.06L12 5.07 4.97 17.51z"
              fill="white"
            />
            <path
              d="M12 5.07v12.44M4.97 17.51L12 11.29l7.03 6.22"
              stroke="white"
              strokeWidth="0.9"
            />
          </svg>
        )

      case 'openai':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7466-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.6668zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
          </svg>
        )

      case 'figma':
        return (
          <svg
            width={size * 0.7}
            height={size}
            viewBox="0 0 38 57"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
              fill="#1ABCFE"
            />
            <path
              d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
              fill="#0ACF83"
            />
            <path
              d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
              fill="#FF7262"
            />
            <path
              d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
              fill="#F24E1E"
            />
            <path
              d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
              fill="#A259FF"
            />
          </svg>
        )

      case 'python':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M11.91 2C6.44 2 6.78 4.38 6.78 4.38L6.8 6.84H12V7.57H4.51S2 7.28 2 12.72c0 5.44 2.2 5.22 2.2 5.22h1.31v-1.85s-.07-2.2 2.16-2.2h5.18s2.1 0 2.1-2.07V4.38S15.42 2 11.91 2zM9.54 3.75a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
              fill="#3776AB"
            />
            <path
              d="M12.09 22c5.47 0 5.13-2.38 5.13-2.38l-.02-2.46H12v-.73h7.49s2.51.29 2.51-5.15c0-5.44-2.2-5.22-2.2-5.22h-1.31v1.85s.07 2.2-2.16 2.2H11.15s-2.1 0-2.1 2.07v7.44s-.47 2.38 3.04 2.38zm2.37-1.75a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
              fill="#FFD43B"
            />
          </svg>
        )

      case 'fastapi':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="11" fill="#009688" />
            <path
              d="M12 2L4 13.5H11.5L10.5 22L20 9.5H12.5L14 2H12Z"
              fill="white"
            />
          </svg>
        )

      case 'langchain':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M6 8a4 4 0 1 0 4 4M14 8a4 4 0 1 1-4 4m0 0v4m0-4h4"
              stroke="#1C3C3C"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="12" r="10" stroke="#00A67E" strokeWidth="2" />
          </svg>
        )

      case 'postgresql':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v.93zm5.9-3.24c-.28-.85-1.07-1.47-1.9-1.69h-.2c-.39-.1-.66-.46-.66-.86V11c0-.55-.45-1-1-1h-2V8h2c.55 0 1-.45 1-1V5.71C17.07 7.07 19 9.32 19 12c0 1.34-.41 2.59-1.1 3.69z"
              fill="#336791"
            />
          </svg>
        )

      case 'redis':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M21.5 8.5L12 3 2.5 8.5 12 14l9.5-5.5zM2.5 15.5L12 21l9.5-5.5M2.5 12L12 17.5l9.5-5.5"
              stroke="#DC382D"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )

      case 'nodejs':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M12 2l9 5.2v10.4l-9 5.2-9-5.2V7.2L12 2z"
              fill="#5FA04E"
            />
            <path
              d="M12 6.5l5.5 3.2v6.4L12 19.3l-5.5-3.2V9.7L12 6.5z"
              fill="white"
            />
          </svg>
        )

      case 'aws':
        return (
          <svg
            width={size * 1.5}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M18.8 17.2c-2.4 1.8-5.7 2.8-8.8 2.8-4.3 0-8.2-1.6-11.2-4.2-.2-.2 0-.6.3-.4 3.2 1.8 7.1 2.9 11.1 2.9 2.8 0 5.7-.6 8.3-1.8.4-.2.7.3.3.7z"
              fill="#FF9900"
            />
            <path
              d="M19.7 16c-.3-.4-1.9-.2-2.7-.1-.2 0-.3-.2-.1-.3 1.2-.9 3.2-.6 3.5-.2.3.4-.1 2.4-1.3 3.4-.2.1-.3 0-.3-.1.2-.8.9-2.3.9-2.7z"
              fill="#FF9900"
            />
            <path
              d="M7.7 9.5c0-.9-.7-1.4-1.8-1.4-.9 0-1.7.4-2.1.8-.1.1-.2 0-.2-.1l-.3-.7c0-.1 0-.2.1-.2.6-.5 1.6-.8 2.7-.8 1.8 0 3 1 3 2.8v3.6c0 .4.1.7.2.9.1.2 0 .3-.1.4l-.8.5c-.1.1-.3 0-.3-.2-.1-.3-.2-.7-.2-.9-.4.6-1.2 1.2-2.3 1.2-1.4 0-2.4-.9-2.4-2.2 0-1.6 1.3-2.3 3.6-2.3h.7v-.4zm-2.4 4.5c.8 0 1.6-.5 2-1.1v-1.2h-.6c-1.4 0-2.3.4-2.3 1.3 0 .7.5 1 1 1zm8.3-5.7h1.4c.2 0 .3.1.3.3l1.8 5.6 1.7-5.6c0-.2.2-.3.3-.3h1.3c.2 0 .3.1.3.3l-2.6 7.4c-.1.2-.2.3-.4.3h-1.2c-.2 0-.3-.1-.4-.3l-1.7-5.3-1.7 5.3c-.1.2-.2.3-.4.3h-1.2c-.2 0-.3-.1-.4-.3l-2.5-7.4c0-.2.1-.3.3-.3z"
              fill="white"
            />
          </svg>
        )

      case 'docker':
        return (
          <svg
            width={size * 1.3}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M13.98 9.57h2.23V7.34H13.98v2.23zm-2.8 0h2.23V7.34h-2.23v2.23zm-2.8 0h2.23V7.34H8.38v2.23zm-2.8 0h2.23V7.34H5.58v2.23zm8.4 2.8h2.23v-2.23h-2.23v2.23zm-2.8 0h2.23v-2.23h-2.23v2.23zm-2.8 0h2.23v-2.23H8.38v2.23zm-2.8 0h2.23v-2.23H5.58v2.23zm-2.8 0h2.23v-2.23H2.78v2.23z"
              fill="#2496ED"
            />
            <path
              d="M23.95 11.88c-.46-.35-1.52-.43-2.31-.24-.13-.74-.53-1.42-1.15-1.92l-.5-.38-.34.52c-.44.68-.61 1.5-.47 2.31-.38.2-.84.28-1.34.28H1.6c-.3 0-.58.11-.8.32-.23.22-.36.52-.37.83.07 1.48.51 2.92 1.28 4.19C3.16 20.35 6 22 10.5 22c5.96 0 10.42-3.13 12.3-8.87.53-.08 1.13-.3 1.59-.78.3-.31.39-.63.4-.67l-.06-.35-.78-.45z"
              fill="#2496ED"
            />
          </svg>
        )

      case 'kubernetes':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z"
              fill="#326CE5"
            />
            <path
              d="M12 6.5l4 2.3v4.6l-4 2.3-4-2.3V8.8l4-2.3z"
              fill="white"
            />
          </svg>
        )

      case 'terraform':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path d="M1.5 2.5l6.5 3.8v7.4l-6.5-3.8V2.5z" fill="#844FBA" />
            <path d="M8.8 6.6l6.5 3.8v7.4l-6.5-3.8V6.6z" fill="#844FBA" />
            <path d="M8.8 14.8l6.5 3.8v7.4l-6.5-3.8V14.8z" fill="#5C4EE5" />
            <path d="M16 10.6l6.5 3.8v7.4l-6.5-3.8V10.6z" fill="#844FBA" />
          </svg>
        )

      case 'graphql':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z"
              stroke="#E10098"
              strokeWidth="1.8"
            />
            <circle cx="12" cy="2" r="2" fill="#E10098" />
            <circle cx="20.66" cy="7" r="2" fill="#E10098" />
            <circle cx="20.66" cy="17" r="2" fill="#E10098" />
            <circle cx="12" cy="22" r="2" fill="#E10098" />
            <circle cx="3.34" cy="17" r="2" fill="#E10098" />
            <circle cx="3.34" cy="7" r="2" fill="#E10098" />
          </svg>
        )

      case 'expo':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path d="M12 2L2 19.5h20L12 2zm0 4.8l6.2 10.7H5.8L12 6.8z" />
          </svg>
        )

      case 'pinecone':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.5l5.5 3.5-5.5 3.5L6.5 8 12 4.5zm-6 4.9l5 3.2v6.4l-5-3.1V9.4zm12 6.5l-5 3.1v-6.4l5-3.2v6.5z"
              fill="#000000"
              stroke="#047857"
              strokeWidth="1.2"
            />
          </svg>
        )

      case 'framer':
      case 'gsap':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
          </svg>
        )

      case 'seo':
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
          >
            <path
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )

      default:
        // Generic modern tech dot
        return (
          <span
            className={`inline-block rounded-full bg-white/40 ${className}`}
            style={{ width: size * 0.4, height: size * 0.4 }}
            aria-hidden="true"
          />
        )
    }
  }

  if (showLabel) {
    return (
      <span className="inline-flex items-center gap-1.5 align-middle">
        {renderIcon()}
        <span className={labelClassName || 'font-mono text-[11px] text-white/60'}>
          {name}
        </span>
      </span>
    )
  }

  return renderIcon()
}
