interface Props {
  value: string;
}

export default function ModBadge({ value }: Props) {
  return <span className="mod-badge">{value}</span>;
}
