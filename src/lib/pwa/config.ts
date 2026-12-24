import { shopInfo } from "@/lib/shop-info";

// Shared by manifest, metadata and install banner.
export const PWA_CONFIG = {
  name: shopInfo.name,
  shortName: shopInfo.name,
  description: shopInfo.description,
  startUrl: "/",
  backgroundColor: "#1b110b",
  themeColor: "#1b110b",
} as const;
