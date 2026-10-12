type TagProps = {
  label: string
  tone?: 'default' | 'selected'
}

export function Tag({ label, tone = 'default' }: TagProps) {
  return <span className={`tag tag--${tone}`}>{label}</span>
}
