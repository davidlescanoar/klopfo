import { Suspense } from "react";
import { CheckScreen } from "@/components/check/CheckScreen";

export default function Page() {
  return (
    <Suspense>
      <CheckScreen />
    </Suspense>
  );
}
