import { iconPaths } from './iconPaths'

export default function Icon({ name = 'code', size = 20, className = '', strokeWidth = 1.8 }) {
  const shape = iconPaths[name] || iconPaths.code
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      focusable="false"
    >
      {shape}
    </svg>
  )
}
