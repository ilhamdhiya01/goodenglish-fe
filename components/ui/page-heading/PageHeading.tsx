import classNames from "classnames";
import React, { forwardRef } from "react";

// Large page title.
const PageHeading = forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ children, className, ...rest }, ref) => (
  <h2
    ref={ref}
    className={classNames(
      "m-0 font-display text-2xl leading-[30px] [font-weight:var(--display-weight)] tracking-[-0.02em] text-ink max-md:text-[22px] max-md:leading-7 md:text-[30px] md:leading-9 flat:font-extrabold flat:tracking-normal",
      className,
    )}
    {...rest}
  >
    {children}
  </h2>
));

PageHeading.displayName = "PageHeading";

export default PageHeading;
