import { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
}

export default function Button({ label, ...props }: Props) {
  return (
    <button {...props}>{label}</button>
  )
}

