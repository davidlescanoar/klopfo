"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { findPosting } from "@/data/postings";
import { useStore } from "@/lib/store";
import { Result } from "./Result";
import { Start } from "./Start";

export function CheckScreen() {
  const { visited, markVisited } = useStore();
  const posting = findPosting(useSearchParams().get("job"));
  useEffect(() => {
    if (!visited) markVisited();
  }, [visited, markVisited]);
  return posting ? <Result key={posting.id} posting={posting} /> : <Start />;
}
