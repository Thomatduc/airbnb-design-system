import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";

const meta = {
  title: "Pages/Home",
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "Airbnb Home page — 1440px desktop, built from component instances." } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const Navigation = () => (
  <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 80px", borderBottom: "1px solid var(--color-border)", width: 1440, margin: "0 auto" }}>
    <div style={{ fontSize: 24, fontWeight: 700, color: "var(--color-primary)" }}>airbnb</div>
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Button variant="tertiary" size="s">Sign up</Button>
      <Button variant="tertiary" size="s">Log in</Button>
    </div>
  </nav>
);

const Hero = () => (
  <section style={{ padding: "80px 80px", background: "linear-gradient(135deg, #FF385C 0%, #E61E4D 100%)", color: "white", width: 1440, margin: "0 auto" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
      <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 16 }}>Start Your Trip with Airbnb</h1>
      <p style={{ fontSize: 18, opacity: 0.9 }}>Find your perfect place to stay</p>
    </div>
  </section>
);

const CardGrid = () => (
  <section style={{ padding: "60px 80px", width: 1440, margin: "0 auto" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
      <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 24 }}>Stay in Seoul</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginBottom: 40 }}>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600" alt="Modern living room" />
          <Card.Info title="Luxury apartment in Gangnam" subtitle="Seoul, South Korea" dates="Nov 15–20" />
          <Card.Rating value={4.92} />
          <Card.Price amount="$189" unit=" night" />
        </Card>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600" alt="Apartment interior" />
          <Card.Info title="Cozy studio in Hongdae" subtitle="Seoul, South Korea" dates="Dec 1–6" />
          <Card.Rating value={4.85} />
          <Card.Price amount="$120" unit=" night" />
        </Card>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600" alt="Bedroom" />
          <Card.Info title="Modern loft in Itaewon" subtitle="Seoul, South Korea" dates="Jan 10–15" />
          <Card.Rating value={4.78} />
          <Card.Price amount="$156" unit=" night" />
        </Card>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600" alt="Kitchen" />
          <Card.Info title="Traditional hanok in Bukchon" subtitle="Seoul, South Korea" dates="Feb 5–10" />
          <Card.Rating value={4.95} />
          <Card.Price amount="$220" unit=" night" />
        </Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginBottom: 40 }}>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600" alt="Exterior" />
          <Card.Info title="Penthouse suite" subtitle="Seoul, South Korea" dates="Mar 1–6" />
          <Card.Rating value={4.88} />
          <Card.Price amount="$275" unit=" night" />
        </Card>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600" alt="Apartment view" />
          <Card.Info title="Garden villa" subtitle="Seoul, South Korea" dates="Apr 10–15" />
          <Card.Rating value={4.91} />
          <Card.Price amount="$198" unit=" night" />
        </Card>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600" alt="Modern living room" />
          <Card.Info title="City view studio" subtitle="Seoul, South Korea" dates="May 5–10" />
          <Card.Rating value={4.76} />
          <Card.Price amount="$145" unit=" night" />
        </Card>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600" alt="Apartment interior" />
          <Card.Info title="Heritage house" subtitle="Seoul, South Korea" dates="Jun 15–20" />
          <Card.Rating value={4.94} />
          <Card.Price amount="$240" unit=" night" />
        </Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600" alt="Bedroom" />
          <Card.Info title="Rooftop apartment" subtitle="Seoul, South Korea" dates="Jul 1–6" />
          <Card.Rating value={4.82} />
          <Card.Price amount="$167" unit=" night" />
        </Card>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600" alt="Kitchen" />
          <Card.Info title="Minimalist loft" subtitle="Seoul, South Korea" dates="Aug 10–15" />
          <Card.Rating value={4.79} />
          <Card.Price amount="$134" unit=" night" />
        </Card>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600" alt="Exterior" />
          <Card.Info title="Luxury condo" subtitle="Seoul, South Korea" dates="Sep 5–10" />
          <Card.Rating value={4.87} />
          <Card.Price amount="$210" unit=" night" />
        </Card>
        <Card>
          <Card.Image src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600" alt="Apartment view" />
          <Card.Info title="Boutique studio" subtitle="Seoul, South Korea" dates="Oct 15–20" />
          <Card.Rating value={4.90} />
          <Card.Price amount="$178" unit=" night" />
        </Card>
      </div>
    </div>
  </section>
);

const FooterLinks = () => (
  <section style={{ padding: "48px 80px", borderTop: "1px solid var(--color-border)", width: 1440, margin: "0 auto" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
      <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Inspiration for future getaways</h3>
      <div style={{ display: "flex", gap: 24, marginBottom: 24, borderBottom: "1px solid var(--color-border)", paddingBottom: 16 }}>
        {["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips", "Airbnb-friendly"].map((tab) => (
          <button key={tab} style={{ background: "none", border: "none", padding: "8px 16px", cursor: "pointer", fontSize: 14, color: "var(--color-text)", borderBottom: tab === "Popular" ? "2px solid var(--color-text)" : "none" }}>{tab}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16, marginBottom: 16 }}>
        {[
          { city: "Washington", type: "Apartment rentals" },
          { city: "West Palm Beach", type: "Cottage rentals" },
          { city: "Savannah", type: "Villa rentals" },
          { city: "Manhattan", type: "Vacation rentals" },
          { city: "Kansas City", type: "Apartment rentals" },
          { city: "Destin", type: "House rentals" },
          { city: "Amsterdam", type: "Cabin rentals" },
          { city: "St. Petersburg", type: "Vacation rentals" },
          { city: "Las Vegas", type: "House rentals" },
          { city: "Cartagena", type: "Villa rentals" },
          { city: "Milan", type: "Condo rentals" },
          { city: "Pocono Mountains", type: "Monthly Rentals" },
        ].map((item) => (
          <div key={item.city} style={{ padding: 8 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{item.city}</div>
            <div style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>{item.type}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center" }}>
        <Button variant="tertiary" size="s">Show more</Button>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer style={{ padding: "48px 80px", background: "var(--color-surface-raised)", width: 1440, margin: "0 auto" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48, marginBottom: 48 }}>
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Support</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {["Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern"].map((item) => (
              <li key={item} style={{ marginBottom: 12, fontSize: 14, color: "var(--color-text-secondary)" }}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Hosting</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {["Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co‑host", "Refer a host"].map((item) => (
              <li key={item} style={{ marginBottom: 12, fontSize: 14, color: "var(--color-text-secondary)" }}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Airbnb</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {["2026 Summer Release", "Newsroom", "New features", "Careers", "Investors", "Gift cards", "Airbnb emergency hotline", "Trip insurance"].map((item) => (
              <li key={item} style={{ marginBottom: 12, fontSize: 14, color: "var(--color-text-secondary)" }}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "var(--color-text-secondary)" }}>
        <div>© 2024 Airbnb, Inc.</div>
        <div>Privacy · Terms · Sitemap</div>
      </div>
    </div>
  </footer>
);

export const HomePage: Story = {
  render: () => (
    <div style={{ fontFamily: "var(--font-sans)", width: 1440, margin: "0 auto" }}>
      <Navigation />
      <Hero />
      <CardGrid />
      <FooterLinks />
      <Footer />
    </div>
  ),
};
