import {
  formatMoney,
  formatOptions,
  formatPriceRange,
  type CategoryView,
  type ProductView,
  type SkuOption,
} from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";
import { VIAL } from "@/lib/scent";
import { shopInfo } from "@/lib/shop-info";
import type { StorefrontView } from "@/lib/storefront";
import type { CatalogAPI } from "@/services/app/api/catalog";
import type { StorefrontAPI } from "@/services/app/api/storefront";
import {
  banners,
  categories as groups,
  defaultSize,
  detailNotice,
  items,
  legal,
  pictureSizes,
  sections,
} from "./items";

const STOCK = 20;
function picture(file: string): ImageAsset {
  const kind = /-([a-z]+)\.webp$/.exec(file)?.[1] ?? "";
  const [width, height] = pictureSizes[kind] ?? defaultSize;
  return { url: `/sample/${file}`, width, height };
}

const categories: CategoryView[] = groups.map(({ id, name, image }) => ({
  id,
  slug: id,
  name,
  image: picture(image),
}));

const SIZES = [VIAL, "작은 병", "큰 병"];
const STAGES = ["첫 향", "중간 향", "남는 향"];

const products: ProductView[] = items.map((item) => {
  const photo = (kind: string) => picture(`${item.id}-${kind}.webp`);
  const skus = SIZES.map((value, index) => {
    const options: SkuOption[] = [{ name: "크기", value }];
    const available = item.soldOut?.includes(value) ? 0 : STOCK;
    return {
      id: `${item.id}-${index + 1}`,
      code: `${item.id}-${index + 1}`,
      options,
      optionLabel: formatOptions(options),
      price: item.prices[index],
      priceLabel: formatMoney(item.prices[index]),
      onHand: available,
      reserved: 0,
      available,
      active: true,
    };
  });
  return {
    id: item.id,
    slug: item.id,
    name: item.name,
    description: item.description,
    categoryId: item.category,
    status: "active",
    statusLabel: "판매 중",
    images: [
      photo("bottle"),
      photo(item.scene ? "scene" : "lit"),
      photo("vial"),
    ],
    detail: {
      scenes: item.notes.map(([title, text], index) => ({
        image: photo(["top", "mid", "base"][index]),
        label: STAGES[index],
        title,
        text,
      })),
      room: { ...item.room, lit: photo("lit"), dark: photo("dark") },
      swatches: [{ value: VIAL, image: photo("vial").url }],
      facts: legal.map(([name, value]) => ({ name, value })),
      table: { title: "", columns: [], rows: [] },
      notice: detailNotice,
    },
    skus,
    priceLabel: formatPriceRange(skus.map((sku) => sku.price)),
    createdLabel: "",
  };
});
const productById = new Map(products.map((product) => [product.id, product]));

const home: StorefrontView = {
  name: shopInfo.name,
  categories,
  banners: banners.map(({ image, mobileImage, ...banner }) => ({
    ...banner,
    image: picture(image),
    ...(mobileImage ? { mobileImage: picture(mobileImage) } : {}),
    alt: banner.title,
    enabled: true,
  })),
  collections: sections.map(({ title, image, items }) => ({
    title,
    ...(image ? { image: picture(image) } : {}),
    products: items.flatMap((id) => productById.get(id) ?? []),
  })),
};

/** 화면, 테스트, 스토리, `pnpm seed:catalog` 가 함께 쓰는 견본 내용. */
export const sampleData = { products, categories, home };

export const sampleStorefront: StorefrontAPI = {
  find: async () => structuredClone(home),
};

const compact = (text: string) =>
  text.normalize("NFC").replaceAll(/\s/g, "").toLowerCase();

export const sampleCatalog: CatalogAPI = {
  find: async (id) => structuredClone(productById.get(id) ?? null),
  categories: async () => structuredClone(categories),
  async findAll(filter, { page, limit }) {
    const search = compact(filter.search);
    const found = products.filter(
      (product) =>
        (!filter.categoryId || product.categoryId === filter.categoryId) &&
        compact(product.name + product.description).includes(search),
    );
    return {
      items: structuredClone(found.slice((page - 1) * limit, page * limit)),
      page,
      limit,
      total: found.length,
      totalPages: Math.ceil(found.length / limit),
    };
  },
};
