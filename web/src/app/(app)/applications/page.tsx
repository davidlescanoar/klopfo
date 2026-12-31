import { Suspense } from "react";
import { ApplicationsScreen } from "@/components/applications/ApplicationsScreen";

export default function Page() {
  return (
    <Suspense>
      <ApplicationsScreen />
    </Suspense>
  );
}
