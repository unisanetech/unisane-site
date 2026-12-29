import ui from './sample.module.css'

export function SampleChoices<T extends string | number>({
  label,
  options,
  value,
  onChange,
  format,
}: {
  label: string
  options: readonly T[]
  value: T
  onChange: (choice: T) => void
  format?: (choice: T) => string
}) {
  return (
    <div className={ui.choices}>
      <span>{label}</span>
      <div role="group" aria-label={label}>
        {options.map((choice) => (
          <button
            key={choice}
            type="button"
            aria-pressed={value === choice}
            onClick={() => onChange(choice)}
          >
            {format ? format(choice) : choice}
          </button>
        ))}
      </div>
    </div>
  )
}
