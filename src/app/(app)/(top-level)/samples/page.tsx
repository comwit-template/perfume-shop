import type { Metadata } from "next";
import Samples from "@/services/app/page/samples";

export const metadata: Metadata = {
  title: "시향 세트",
  description: "여덟 개의 방에서 세 가지 향을 골라 시향 병으로 먼저 맡아 봐요.",
};

export default function Page({ searchParams }: PageProps<"/samples">) {
  return <Samples searchParams={searchParams} />;
}
