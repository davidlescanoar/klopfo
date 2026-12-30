import { Suspense } from "react";
import { TodayScreen } from "@/components/TodayScreen";

export default function Page() {
  return (
    <Suspense>
      <TodayScreen />
    </Suspense>
  );
}
