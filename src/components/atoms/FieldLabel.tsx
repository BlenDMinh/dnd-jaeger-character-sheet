interface Props {
  children: React.ReactNode;
}

export default function FieldLabel({ children }: Props) {
  return <div className="field-label">{children}</div>;
}
