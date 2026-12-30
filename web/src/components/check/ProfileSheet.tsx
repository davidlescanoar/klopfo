"use client";

import { useStore } from "@/lib/store";
import { ProfileForm } from "../ProfileForm";
import { Sheet } from "../Sheet";

export function ProfileSheet({ onClose }: { onClose: () => void }) {
  const { t } = useStore();
  return (
    <Sheet title={t("profile.title")} onClose={onClose}>
      <div style={{ marginTop: 12 }}>
        <ProfileForm />
      </div>
    </Sheet>
  );
}
