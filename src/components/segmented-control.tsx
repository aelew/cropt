interface SegmentedControlProps<T extends string> {
  label: string;
  options: Array<{ id: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="bg-ink/8 flex w-fit gap-0.5 rounded-xl p-1"
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className="text-graphite hover:text-ink aria-pressed:bg-ink aria-pressed:text-table h-9 rounded-lg px-3 text-sm font-medium transition-colors sm:px-4"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
