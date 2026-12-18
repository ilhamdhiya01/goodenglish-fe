import classNames from "classnames";
import Link from "next/link";
import React from "react";
import type { IconType } from "react-icons";
import { LuChevronRight } from "react-icons/lu";

interface MenuRowProps {
  title: React.ReactNode;
  /** Icon before the title (the menu's own icon). */
  icon?: IconType;
  /** Second line ("Tema, suara, ekspor & impor progres"). */
  sub?: React.ReactNode;
  /** Navigates; otherwise a button, or plain text without onClick (a
   * result's figures). */
  href?: string;
  onClick?: () => void;
  /** Right side; a chevron by default, `null` for none. */
  trailing?: React.ReactNode;
  tone?: "default" | "bad";
  disabled?: boolean;
  "aria-current"?: "page";
}

// One full-width row of a phone list (Lainnya, Pengaturan): title, optional
// second line, chevron; a line under each row except the last. box-content:
// 56px plus its padding, as the phone mock renders its rows.
const MenuRow = ({
  title,
  icon: Icon,
  sub,
  href,
  onClick,
  trailing = <LuChevronRight aria-hidden size={18} className="text-ink-2" />,
  tone = "default",
  disabled,
  "aria-current": current,
}: MenuRowProps) => {
  const cls = classNames(
    "box-content! flex min-h-14 w-full items-center gap-3 border-b-2 border-line py-2 text-left no-underline focus-ring last:border-b-0 disabled:cursor-not-allowed disabled:text-ink-3 flat:border-b",
    tone === "bad" ? "text-bad" : "text-ink",
    (href || onClick) && "cursor-pointer",
  );
  const body = (
    <>
      {Icon && (
        <Icon
          aria-hidden
          size={20}
          className={classNames(
            "shrink-0",
            tone === "bad" ? "text-bad" : "text-ink-2",
          )}
        />
      )}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[15px] leading-[22px] font-bold">{title}</span>
        {sub && (
          <span className="text-[13px] leading-[18px] text-ink-2">{sub}</span>
        )}
      </span>
      {trailing}
    </>
  );
  if (href)
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-current={current}
        className={cls}
      >
        {body}
      </Link>
    );
  if (!onClick) return <div className={cls}>{body}</div>;
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={cls}>
      {body}
    </button>
  );
};

export default MenuRow;
