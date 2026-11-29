"use client";

import { useLocale, useTranslations } from "next-intl";
import { STRUCTURES } from "@/data/structures";
import { useAnatomyStore } from "@/store/anatomyStore";
import type { AppLocale } from "@/i18n/routing";

export function StructureBrowser() {
  const t = useTranslations("atlas");
  const locale = useLocale() as AppLocale;
  const selectedId = useAnatomyStore((s) => s.selectedId);
  const setSelected = useAnatomyStore((s) => s.setSelected);
  return (
    <label htmlFor="structure-browser" className="flex flex-col gap-2 text-sm font-medium">
      {t("browser")}
      <select id="structure-browser" value={selectedId ?? ""} onChange={(event) => setSelected(event.target.value || null)}
        className="w-full rounded-md border bg-background p-2 text-sm">
        <option value="">{t("chooseStructure")}</option>
        {STRUCTURES.map((structure) => (
          <option key={structure.id} value={structure.id}>{structure.name[locale]}</option>
        ))}
      </select>
    </label>
  );
}
