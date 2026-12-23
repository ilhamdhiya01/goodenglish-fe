"use client";

import React, { useEffect, useRef } from "react";

import MenuRow from "@/components/shared/patterns/menu-row";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";

import ProfileBlock from "../account/ProfileBlock";
import { SettingsGroups, useSettingsSub } from "../account/SettingsScreen";
import type { AccountAction } from "../account/useAccountActions";
import type { NavEntry } from "./useNavItems";

const SUB: Partial<Record<NavEntry["id"], string>> = {
  listening: "Dikte, dengar & jawab, bunyi mirip",
  grammar: "Panduan & latihan soal",
  scenario: "Percakapan & main peran",
};

// The Pengaturan rows in Lainnya, in the mock's order; Keluar last, alone.
const SETTINGS = [
  {
    label: "Pengaturan",
    ids: [
      "tujuan",
      "theme",
      "voice",
      "pengingat",
      "google",
      "install",
      "export",
      "import",
      "admin",
    ],
  },
  { label: "", ids: ["logout"] },
];

// "Lainnya" on a phone: the profile block, "Menu lain" (the menus that don't
// fit the bottom nav, Progres, Tes penempatan), then the Pengaturan rows and
// Keluar. A page between the top bar and the bottom nav, which stay usable;
// Escape or picking a menu closes it.
const MoreScreen = ({
  id,
  more,
  actions,
  onClose,
}: {
  id: string;
  more: NavEntry[];
  actions: AccountAction[];
  onClose: () => void;
}) => {
  const { sub, open } = useSettingsSub();
  const headRef = useRef<HTMLHeadingElement>(null);
  const placement = actions.find((a) => a.id === "placement");

  // Focus moves in, and back to the "Lainnya" button when it closes.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    headRef.current?.focus();
    return () => prev?.focus();
  }, []);
  useEffect(() => {
    if (sub) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sub, onClose]);

  const row = (m: NavEntry) => (
    <MenuRow
      key={m.id}
      href={m.path}
      icon={m.icon}
      title={m.label}
      sub={SUB[m.id]}
      aria-current={m.active ? "page" : undefined}
      onClick={onClose}
    />
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="fixed inset-x-0 top-(--shell-top) bottom-(--nav-h) z-20 flex flex-col gap-3 overflow-y-auto overscroll-contain bg-paper px-5 pt-[18px] pb-4 md:hidden"
    >
      <PageHeading
        id={`${id}-title`}
        ref={headRef}
        tabIndex={-1}
        className="max-md:text-[20px]!"
      >
        Lainnya
      </PageHeading>
      <div className="py-1">
        <ProfileBlock variant="phone" />
      </div>
      <div className="flex flex-col">
        <SectionLabel>Menu lain</SectionLabel>
        {more.map(row)}
        {placement && (
          <MenuRow
            icon={placement.icon}
            title={placement.label}
            onClick={() => {
              onClose();
              placement.onSelect();
            }}
          />
        )}
      </div>
      <SettingsGroups
        actions={actions}
        groups={SETTINGS}
        withPlacement={false}
        onOpen={open}
        onDone={onClose}
      />
      {sub}
    </section>
  );
};

export default MoreScreen;
