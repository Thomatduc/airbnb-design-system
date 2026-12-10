import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { DashedBorder } from "../components/DashedBorder";

const meta = {
  title: "Pages/Listing",
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "Airbnb Listing Detail page — 1440px desktop, built from component instances." } },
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

const ImageGallery = () => (
  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 8, marginBottom: 48, height: 400 }}>
    <div style={{ gridColumn: "1 / 2", gridRow: "1 / 3", borderRadius: 8, overflow: "hidden" }}>
      <img 
        src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200" 
        alt="Modern living room" 
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
    <div style={{ borderRadius: 8, overflow: "hidden" }}>
      <img 
        src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600" 
        alt="Bedroom" 
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
    <div style={{ borderRadius: 8, overflow: "hidden" }}>
      <img 
        src="https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600" 
        alt="Kitchen" 
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
    <div style={{ borderRadius: 8, overflow: "hidden" }}>
      <img 
        src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600" 
        alt="Bathroom" 
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
    <div style={{ borderRadius: 8, overflow: "hidden" }}>
      <img 
        src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600" 
        alt="City view" 
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
  </div>
);

const ListingContent = () => (
  <section style={{ padding: "48px 80px", width: 1440, margin: "0 auto" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
      <ImageGallery />
      <div style={{ display: "grid", gridTemplateColumns: "calc(100% - 384px) 384px", gap: 48 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 600, marginBottom: 8 }}>Luxury apartment with stunning city view</h1>
          <div style={{ display: "flex", gap: 16, marginBottom: 24, fontSize: 14, color: "var(--color-text-secondary)" }}>
            <span>4.92 · 128 reviews</span>
            <span>Seoul, South Korea</span>
          </div>

          <div style={{ borderBottom: "1px solid var(--color-border)", paddingBottom: 24, marginBottom: 24 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16 }}>Entire rental unit hosted by Jane</h2>
            <div style={{ display: "flex", gap: 24, fontSize: 14 }}>
              <span>4 guests</span>
              <span>· 2 bedrooms</span>
              <span>· 2 beds</span>
              <span>· 1 bath</span>
            </div>
          </div>

          <div style={{ borderBottom: "1px solid var(--color-border)", paddingBottom: 24, marginBottom: 24 }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>About this place</h3>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--color-text-secondary)" }}>
              Experience luxury living in this stunning apartment with panoramic city views. 
              Located in the heart of Seoul, this modern space offers everything you need for a comfortable stay.
            </p>
          </div>

          <div style={{ borderBottom: "1px solid var(--color-border)", paddingBottom: 24, marginBottom: 24 }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>What this place offers</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, fontSize: 14 }}>
              {["Wifi", "Kitchen", "Washer", "Dryer", "Air conditioning", "Heating", "TV", "Free parking"].map((amenity) => (
                <div key={amenity}>✓ {amenity}</div>
              ))}
            </div>
          </div>

          <div style={{ borderBottom: "1px solid var(--color-border)", paddingBottom: 24, marginBottom: 24 }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>5 nights in Seoul</h3>
            <div style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>
              Nov 15, 2024 – Nov 20, 2024
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Hosted by Jane</h3>
            <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--color-disabled-text)" }} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Jane</div>
                <div style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>Superhost · 4 years hosting</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <Card>
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
                <div>
                  <span style={{ fontSize: 22, fontWeight: 600 }}>$189</span>
                  <span style={{ fontSize: 14, color: "var(--color-text-secondary)" }}> night</span>
                </div>
                <div style={{ fontSize: 14, display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ fontWeight: 600 }}>4.92</span>
                  <span style={{ color: "var(--color-text-secondary)" }}>·</span>
                  <span style={{ color: "var(--color-text-secondary)" }}>128 reviews</span>
                </div>
              </div>

              <DashedBorder style={{ marginBottom: 24 }}>
                <div style={{ padding: 16 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Check-in</div>
                      <div style={{ fontSize: 14 }}>11/15/2024</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Checkout</div>
                      <div style={{ fontSize: 14 }}>11/20/2024</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Guests</div>
                    <div style={{ fontSize: 14 }}>2 guests</div>
                  </div>
                </div>
              </DashedBorder>

              <Button variant="primary" size="l" style={{ width: "100%", marginBottom: 16 }}>Reserve</Button>
              
              <p style={{ textAlign: "center", fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 24 }}>
                You won't be charged yet
              </p>

              <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14 }}>
                  <span style={{ textDecoration: "underline", color: "var(--color-text-secondary)" }}>$189 x 5 nights</span>
                  <span>$945</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14 }}>
                  <span style={{ textDecoration: "underline", color: "var(--color-text-secondary)" }}>Cleaning fee</span>
                  <span>$50</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14 }}>
                  <span style={{ textDecoration: "underline", color: "var(--color-text-secondary)" }}>Airbnb service fee</span>
                  <span>$142</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 16, marginTop: 16, borderTop: "1px solid var(--color-border)", fontWeight: 600, fontSize: 16 }}>
                  <span>Total before taxes</span>
                  <span>$1,137</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer style={{ padding: "48px 80px", background: "var(--color-surface-raised)", marginTop: 48, width: 1440, margin: "0 auto" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48, marginBottom: 48 }}>
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Support</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {["Help Center", "AirCover", "Travel insurance"].map((item) => (
              <li key={item} style={{ marginBottom: 12, fontSize: 14, color: "var(--color-text-secondary)" }}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Hosting</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {["Airbnb your home", "AirCover for Hosts", "Hosting resources"].map((item) => (
              <li key={item} style={{ marginBottom: 12, fontSize: 14, color: "var(--color-text-secondary)" }}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Airbnb</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {["Newsroom", "New features", "Careers"].map((item) => (
              <li key={item} style={{ marginBottom: 12, fontSize: 14, color: "var(--color-text-secondary)" }}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: 24, fontSize: 12, color: "var(--color-text-secondary)" }}>
        © 2024 Airbnb, Inc. · Privacy · Terms · Sitemap
      </div>
    </div>
  </footer>
);

export const ListingPage: Story = {
  render: () => (
    <div style={{ fontFamily: "var(--font-sans)", width: 1440, margin: "0 auto" }}>
      <Navigation />
      <ListingContent />
      <Footer />
    </div>
  ),
};
