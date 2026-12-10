import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { TopNav } from "./TopNav";

const FIGMA_URL =
  "https://www.figma.com/design/C3zIRLvJOBEKNRr6kmXSZX/Airbnb-UI-Kit--Community-?node-id=8-297";

const meta = {
  title: "Components/TopNav",
  component: TopNav,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Top navigation bar with logo, centered search pill, \"Become a Host\" link, and profile menu button.",
      },
    },
    viewport: {
      defaultViewport: "desktop",
      viewports: {
        desktop: { name: "Desktop", styles: { width: "1440px", height: "900px" } },
      },
    },
  },
  args: {
    onSearchClick: fn(),
    onProfileClick: fn(),
    onHostClick: fn(),
  },
} satisfies Meta<typeof TopNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-topnav");
    expect(nav).toBeInTheDocument();

    const search = canvas.getByLabelText("Search stays");
    const host = canvas.getByText("Become a Host");
    const profile = canvas.getByLabelText("User menu");

    await userEvent.click(search);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);

    await userEvent.click(host);
    await expect(args.onHostClick).toHaveBeenCalledTimes(1);

    await userEvent.click(profile);
    await expect(args.onProfileClick).toHaveBeenCalledTimes(1);
  },
};

export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByLabelText("Search stays");
    search.focus();
    expect(document.activeElement).toBe(search);

    await userEvent.tab();
    expect(document.activeElement).toBe(canvas.getByText("Become a Host"));

    await userEvent.tab();
    expect(document.activeElement).toBe(canvas.getByLabelText("User menu"));
  },
};
