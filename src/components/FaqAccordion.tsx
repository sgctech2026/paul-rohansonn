import { WireHeading, WireText } from "@/components/wire";

export function FaqChevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 text-silver transition-transform duration-200 motion-reduce:transition-none ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="M3 6L8 11L13 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function FaqAccordionItem({
  id,
  open,
  onToggle,
  question,
  answer,
  questionWidth = "70%",
  paddingClass = "py-6",
  highlighted = false,
  headingLevel: HeadingTag = "h4",
}: {
  id: string;
  open: boolean;
  onToggle: () => void;
  question?: string;
  answer?: string;
  questionWidth?: string;
  paddingClass?: string;
  highlighted?: boolean;
  headingLevel?: "h3" | "h4";
}) {
  return (
    <div
      className={`border-b border-hairline ${
        highlighted ? "border-l border-l-electric-purple pl-4" : ""
      }`}
    >
      <HeadingTag>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className={`flex w-full items-center justify-between gap-6 ${paddingClass} text-left`}
        >
          {question ? (
            <span
              className={`text-body flex-1 transition-colors duration-200 motion-reduce:transition-none ${
                open ? "text-pure-white" : "text-platinum"
              }`}
            >
              {question}
            </span>
          ) : (
            <WireHeading lines={1} width={questionWidth} className="flex-1" />
          )}
          <FaqChevron open={open} />
        </button>
      </HeadingTag>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        data-open={open}
        className="pr-faq-panel"
      >
        <div>
          <div className="pb-6">
            {answer ? (
              <p className="text-body max-w-[70ch] text-silver">{answer}</p>
            ) : (
              <WireText lines={3} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

