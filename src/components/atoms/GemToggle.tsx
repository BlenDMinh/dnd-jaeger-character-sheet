interface Props {
  active: boolean;
  onToggle: () => void;
  label?: string;
}

export default function GemToggle({ active, onToggle, label }: Props) {
  return (
    <div
      className={`focus-gem${active ? " focus-gem-on" : ""}`}
      onClick={onToggle}
      role="button"
      aria-pressed={active}
      aria-label={label}
    />
  );
}
