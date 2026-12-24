/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import Finder from "@/services/app/page/finder";
import Samples from "@/services/app/page/samples";
import { sampleStore } from "../fixtures";

const time = Promise.resolve({});
const weather = Promise.resolve({ time: "저녁" });
const room = Promise.resolve({ time: "저녁", weather: "비" });
const [first] = sampleStore.products;
const result = Promise.resolve({ time: "저녁", weather: "비", room: first.id });
const picked = Promise.resolve({ pick: first.id });

const meta = {
  id: "shop-finder",
  title: "쇼핑몰/향 찾기와 시향 세트",
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/finder" } },
    apiMock: { data: sampleStore },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
function Route({ searchParams }: { searchParams: typeof time }) {
  return (
    <TopLevelLayout>
      <Finder searchParams={searchParams} />
    </TopLevelLayout>
  );
}

export const Time: Story = { name: "시간", render: () => <Route searchParams={time} /> };
export const Weather: Story = { name: "날씨", render: () => <Route searchParams={weather} /> };
export const Room: Story = { name: "방", render: () => <Route searchParams={room} /> };
export const Result: Story = {
  name: "찾은 향",
  render: () => <Route searchParams={result} />,
  play: async ({ canvasElement }) => {
    const found = await within(canvasElement).findAllByRole("link", {
      name: /어울려요|향이에요/,
    });
    await expect(found[0]).toHaveAttribute("href", "/products/" + first.id);
  },
};
export const SampleSet: Story = {
  name: "시향 세트",
  render: () => (
    <TopLevelLayout>
      <Samples searchParams={picked} />
    </TopLevelLayout>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const { name } of sampleStore.products.slice(1, 3))
      await userEvent.click(
        await canvas.findByRole("button", { name: name + " 시향 병" }),
      );
    await expect(
      canvas.getByRole("button", { name: /시향 세트 담기/ }),
    ).toBeEnabled();
  },
};
