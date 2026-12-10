import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Card } from "./index";

const FIGMA_URL =
  "https://www.figma.com/design/C3zIRLvJOBEKNRr6kmXSZX/?node-id=238-2378";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A surface that groups related content. Use subcomponents to compose different card types." } },
  },
  args: { children: "Card" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const DefaultCard: Story = {
  args: {
    children: (
      <>
        <Card.Image src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600" alt="Modern living room" />
        <Card.Info title="Groveland, California" subtitle="Yosemite National Park" dates="Oct 23 - 28" />
        <Card.Rating value={4.91} />
        <Card.Price amount="$289" unit=" night" />
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    await expect(canvas.getByTestId("ds-card-image")).toBeInTheDocument();
  },
};

export const SleepCard: Story = {
  args: {
    children: (
      <>
        <Card.Image src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600" alt="Apartment interior" />
        <Card.Info title="Tiny home in Twentynine Palms" dates="2 single beds" />
        <Card.Price amount="$120" unit=" night" />
      </>
    ),
  },
};

export const ReservationCard: Story = {
  args: {
    children: (
      <>
        <Card.Image src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600" alt="Bedroom" />
        <Card.Info title="Entire rental unit in Los Angeles" subtitle="4 guests · 2 bedrooms · 2 beds · 1 bath" dates="Dec 15–20, 2024" />
        <Card.Rating value={4.99} />
        <Card.Price amount="$440" unit=" night" />
      </>
    ),
  },
};

export const ConfirmationCard: Story = {
  args: {
    children: (
      <>
        <Card.Image src="https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600" alt="Kitchen" />
        <Card.Info title="Your reservation is confirmed!" subtitle="Check-in: Dec 15, 2024" dates="Checkout: Dec 20, 2024" />
        <Card.Rating value={4.66} />
      </>
    ),
  },
};

export const DiscountCard: Story = {
  args: {
    children: (
      <>
        <Card.Image src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600" alt="Exterior" />
        <Card.Badge>20% off</Card.Badge>
        <Card.Info title="Cabin in Big Bear Lake" dates="Jan 5–10, 2025" />
        <Card.Rating value={4.84} />
        <Card.Price amount="$289" unit=" night" original="$360" />
      </>
    ),
  },
};

export const MapCard: Story = {
  args: {
    children: (
      <>
        <Card.Image src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600" alt="Apartment view" />
        <Card.Info title="Malibu, California" dates="Apr 17–22" />
        <Card.Price amount="$150" unit=" night" />
      </>
    ),
  },
};

/** All card variants side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, 300px)", gap: 24 }}>
      <Card>
        <Card.Image src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600" alt="Modern living room" />
        <Card.Info title="Groveland, California" subtitle="Yosemite National Park" dates="Oct 23 - 28" />
        <Card.Rating value={4.91} />
        <Card.Price amount="$289" unit=" night" />
      </Card>
      <Card>
        <Card.Image src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600" alt="Apartment interior" />
        <Card.Info title="Tiny home in Twentynine Palms" dates="2 single beds" />
        <Card.Price amount="$120" unit=" night" />
      </Card>
      <Card>
        <Card.Image src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600" alt="Bedroom" />
        <Card.Info title="Entire rental unit in Los Angeles" subtitle="4 guests · 2 bedrooms · 2 beds · 1 bath" dates="Dec 15–20, 2024" />
        <Card.Rating value={4.99} />
        <Card.Price amount="$440" unit=" night" />
      </Card>
    </div>
  ),
};
