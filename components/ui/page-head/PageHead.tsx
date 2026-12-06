import classNames from "classnames";
import React from "react";

import { PAGE_TITLE } from "../page-heading/PageHeading";
import SectionLabel from "../section-label";

interface PageHeadProps {
  title: React.ReactNode;
  /** Small line above the title. */
  eyebrow?: React.ReactNode;
  /** One line under the title. */
  lead?: React.ReactNode;
  /** On the right, level with the title's bottom (the page's main button). */
  actions?: React.ReactNode;
  className?: string;
}

// The head of a page in the three-column layout (≥700px): title with a line
// under it on the left, the page's actions on the right. Tabs go under it
// (LineTabs).
const PageHead = ({
  title,
  eyebrow,
  lead,
  actions,
  className,
}: PageHeadProps) => (
  <div
    className={classNames(
      // The text gives way (wraps) before the actions drop under it.
      "flex items-end justify-between gap-x-4 gap-y-3",
      className,
    )}
  >
    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
      {eyebrow && <SectionLabel>{eyebrow}</SectionLabel>}
      <h2 className={PAGE_TITLE}>{title}</h2>
      {lead && (
        // Room for two lines whatever the text, so the head is one height
        // on every page.
        <p className="m-0 mt-0.5 line-clamp-2 text-[13px] leading-5 font-medium text-ink-2 md:min-h-10">
          {lead}
        </p>
      )}
    </div>
    {actions && (
      <div className="flex shrink-0 items-center gap-2">{actions}</div>
    )}
  </div>
);

export default PageHead;
