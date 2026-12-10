import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { DashedBorder } from "./DashedBorder";

const meta = {
  title: "Components/DashedBorder",
  component: DashedBorder,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: "A decorative container with a dashed border." } },
  },
  args: { children: "Content inside dashed border" },
} satisfies Meta<typeof DashedBorder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dashed-border")).toBeInTheDocument();
  },
};

export const WithContent: Story = {
  args: {
    children: (
      <div style={{ padding: 24, textAlign: "center" }}>
        <h3 style={{ margin: "0 0 8px" }}>Card Placeholder</h3>
        <p style={{ margin: 0, color: "var(--color-text-secondary)" }}>
          This is a dashed border container
        </p>
      </div>
    ),
  },
};

export const CustomColor: Story = {
  args: {
    borderColor: "var(--color-primary)",
    children: "Custom purple border",
  },
};

export const CustomRadius: Story = {
  args: {
    borderRadius: "16px",
    children: "Rounded corners",
  },
};
