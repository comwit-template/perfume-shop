import type { Metadata } from "next";
import Finder from "@/services/app/page/finder";

export const metadata: Metadata = {
  title: "향 찾기",
  description: "시간, 날씨, 머물고 싶은 방을 고르면 어울리는 향 세 개를 찾아요.",
};

export default function Page({ searchParams }: PageProps<"/finder">) {
  return <Finder searchParams={searchParams} />;
}
