import { useState } from "react";
import type { ReactNode } from "react";

interface AccordionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export default function Accordion({
  title,
  children,
  defaultOpen = false,
}: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`accordion${open ? " accordion-open" : ""}`}>
      <button className="accordion-trigger" onClick={() => setOpen((o) => !o)}>
        <span
          className="accordion-title"
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <span className={`accordion-icon${open ? " rotated" : ""}`}>›</span>
      </button>
      {open && <div className="accordion-panel">{children}</div>}
    </div>
  );
}
