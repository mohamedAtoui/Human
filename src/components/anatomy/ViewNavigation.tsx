"use client";
import { useTranslations } from "next-intl";
import { useAnatomyStore, type ViewAction } from "@/store/anatomyStore";

export function ViewNavigation() {
  const t = useTranslations("atlas");
  const request = useAnatomyStore((state) => state.requestView);
  const buttons: [ViewAction, string, string][] = [
    ["left", "rotateLeft", "←"], ["right", "rotateRight", "→"],
    ["in", "zoomIn", "+"], ["out", "zoomOut", "−"], ["reset", "resetView", "↺"],
  ];
  return <div className="viewer-navigation" role="group" aria-label={t("resetView")}>
    {buttons.map(([action, label, symbol]) => <button key={action} type="button"
      onClick={() => request(action)} aria-label={t(label)} title={t(label)}>{symbol}</button>)}
  </div>;
}
