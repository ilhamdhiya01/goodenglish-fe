import classNames from "classnames";
import React, { forwardRef } from "react";

/** The page title's look, for a title that is something else too (a phone
 * page's title that opens a picker): the theme's display face. */
export const PAGE_TITLE =
  "m-0 font-display text-2xl leading-[30px] [font-weight:var(--display-weight)] tracking-[-0.02em] text-ink max-md:text-[22px] max-md:leading-7 md:text-[23px] md:leading-tight flat:font-extrabold flat:tracking-normal";

// Large page title.
const PageHeading = forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ children, className, ...rest }, ref) => (
  <h2 ref={ref} className={classNames(PAGE_TITLE, className)} {...rest}>
    {children}
  </h2>
));

PageHeading.displayName = "PageHeading";

export default PageHeading;
