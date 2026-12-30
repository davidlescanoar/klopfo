"use client";

import { useStore } from "@/lib/store";
import { groupOf, type Group } from "@/lib/today";
import { type Application } from "@/lib/types";
import { Icon, type IconName } from "../Icon";

const GROUP_ICON: Record<Group, IconName> = { turn: "pen", waiting: "clock", closed: "archive" };

export function StatusTag({ app }: { app: Application }) {
  const { t } = useStore();
  const group = groupOf(app);
  return (
    <span className={`tagp ${group}`}>
      <Icon name={GROUP_ICON[group]} />
      {t(`apps.status.${app.status}`)}
    </span>
  );
}
