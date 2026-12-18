"use client";

import React, { useEffect, useRef, useState } from "react";
import { LuSettings } from "react-icons/lu";

import MenuRow from "@/components/shared/patterns/menu-row";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";

import SettingsScreen from "../account/SettingsScreen";
import type { AccountAction } from "../account/useAccountActions";
import { byGroup, type NavEntry } from "./useNavItems";

const SUB: Partial<Record<NavEntry["id"], string>> = {
  listening: "Dikte, dengar & jawab, bunyi mirip",
  grammar: "Panduan & latihan soal",
  scenario: "Percakapan & main peran",
};

// "Lainnya" on a phone: the menus that don't fit the bottom nav, then "Kamu"
// (Progres, Tes penempatan, Pengaturan). A page between the top bar and the
// bottom nav, which stay usable; Escape or picking a menu closes it.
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
  const [settings, setSettings] = useState(false);
  const headRef = useRef<HTMLHeadingElement>(null);
  const placement = actions.find((a) => a.id === "placement");
  const own = more.filter((m) => m.group === "laporan");

  // Focus moves in, and back to the "Lainnya" button when it closes.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    headRef.current?.focus();
    return () => prev?.focus();
  }, []);
  useEffect(() => {
    if (settings) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [settings, onClose]);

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
      <PageHeading id={`${id}-title`} ref={headRef} tabIndex={-1}>
        Lainnya
      </PageHeading>
      {byGroup(more.filter((m) => m.group !== "laporan")).map((g) => (
        <div key={g.group} className="flex flex-col">
          {g.label && <SectionLabel>{g.label}</SectionLabel>}
          {g.items.map(row)}
        </div>
      ))}
      <div className="flex flex-col">
        <SectionLabel>Kamu</SectionLabel>
        {own.map(row)}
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
        <MenuRow
          icon={LuSettings}
          title="Pengaturan"
          sub="Tujuan belajar, tema, suara, ekspor & impor"
          onClick={() => setSettings(true)}
        />
      </div>
      {settings && (
        <SettingsScreen
          actions={actions}
          withPlacement={false}
          onClose={() => setSettings(false)}
          onDone={onClose}
        />
      )}
    </section>
  );
};

export default MoreScreen;
