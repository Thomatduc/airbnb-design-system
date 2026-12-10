import { useState } from "react";
import { Card } from "../../src/components/Card";
import { Button } from "../../src/components/Button";
import { navigate, DemoModal, NavButtons, useToast, ToastContainer, FooterLink } from "../shared";

const TABS = ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips", "Airbnb-friendly"];

const ALL_GETAWAYS = [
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
];

const LISTINGS = [
  { img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600", alt: "Modern living room", title: "Luxury apartment in Gangnam", subtitle: "Seoul, South Korea", dates: "Nov 15–20", rating: 4.92, price: "$189" },
  { img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600", alt: "Apartment interior", title: "Cozy studio in Hongdae", subtitle: "Seoul, South Korea", dates: "Dec 1–6", rating: 4.85, price: "$120" },
  { img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600", alt: "Bedroom", title: "Modern loft in Itaewon", subtitle: "Seoul, South Korea", dates: "Jan 10–15", rating: 4.78, price: "$156" },
  { img: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600", alt: "Kitchen", title: "Traditional hanok in Bukchon", subtitle: "Seoul, South Korea", dates: "Feb 5–10", rating: 4.95, price: "$220" },
  { img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600", alt: "Exterior", title: "Penthouse suite", subtitle: "Seoul, South Korea", dates: "Mar 1–6", rating: 4.88, price: "$275" },
  { img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600", alt: "Apartment view", title: "Garden villa", subtitle: "Seoul, South Korea", dates: "Apr 10–15", rating: 4.91, price: "$198" },
  { img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600", alt: "Modern living room", title: "City view studio", subtitle: "Seoul, South Korea", dates: "May 5–10", rating: 4.76, price: "$145" },
  { img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600", alt: "Apartment interior", title: "Heritage house", subtitle: "Seoul, South Korea", dates: "Jun 15–20", rating: 4.94, price: "$240" },
  { img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600", alt: "Bedroom", title: "Rooftop apartment", subtitle: "Seoul, South Korea", dates: "Jul 1–6", rating: 4.82, price: "$167" },
  { img: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600", alt: "Kitchen", title: "Minimalist loft", subtitle: "Seoul, South Korea", dates: "Aug 10–15", rating: 4.79, price: "$134" },
  { img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600", alt: "Exterior", title: "Luxury condo", subtitle: "Seoul, South Korea", dates: "Sep 5–10", rating: 4.87, price: "$210" },
  { img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600", alt: "Apartment view", title: "Boutique studio", subtitle: "Seoul, South Korea", dates: "Oct 15–20", rating: 4.90, price: "$178" },
];

function ListingCard({ img, alt, title, subtitle, dates, rating, price }: (typeof LISTINGS)[0]) {
  const [hovered, setHovered] = useState(false);
  return (
    <Card
      style={{ cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s", transform: hovered ? "translateY(-4px)" : "none", boxShadow: hovered ? "0 8px 24px rgba(0,0,0,0.12)" : "none" }}
      onClick={() => navigate("/detail")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Card.Image src={img} alt={alt} />
      <Card.Info title={title} subtitle={subtitle} dates={dates} />
      <Card.Rating value={rating} />
      <Card.Price amount={price} unit=" night" />
    </Card>
  );
}

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Popular");
  const [showAll, setShowAll] = useState(false);
  const { toasts, showToast } = useToast();

  const displayedGetaways = showAll ? ALL_GETAWAYS : ALL_GETAWAYS.slice(0, 6);

  return (
    <div style={{ fontFamily: "var(--font-sans)", width: 1440, margin: "0 auto" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 80px", borderBottom: "1px solid var(--color-border)", width: 1440, margin: "0 auto" }}>
        <div style={{ fontSize: 24, fontWeight: 700, color: "var(--color-primary)", cursor: "pointer" }} onClick={() => navigate("/")}>airbnb</div>
        <NavButtons onSignUp={() => setModalOpen(true)} />
      </nav>

      <section style={{ padding: "80px 80px", background: "linear-gradient(135deg, #FF385C 0%, #E61E4D 100%)", color: "white", width: 1440, margin: "0 auto" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 16 }}>Start Your Trip with Airbnb</h1>
          <p style={{ fontSize: 18, opacity: 0.9 }}>Find your perfect place to stay</p>
        </div>
      </section>

      <section style={{ padding: "60px 80px", width: 1440, margin: "0 auto" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 24 }}>Stay in Seoul</h2>
          {[0, 1, 2].map((row) => (
            <div key={row} style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginBottom: row < 2 ? 40 : 0 }}>
              {LISTINGS.slice(row * 4, row * 4 + 4).map((listing) => (
                <ListingCard key={listing.title} {...listing} />
              ))}
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "48px 80px", borderTop: "1px solid var(--color-border)", width: 1440, margin: "0 auto" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Inspiration for future getaways</h3>
          <div style={{ display: "flex", gap: 24, marginBottom: 24, borderBottom: "1px solid var(--color-border)", paddingBottom: 16 }}>
            {TABS.map((tab) => (
              <button key={tab} style={{ background: "none", border: "none", padding: "8px 16px", cursor: "pointer", fontSize: 14, color: "var(--color-text)", borderBottom: activeTab === tab ? "2px solid var(--color-text)" : "2px solid transparent", fontWeight: activeTab === tab ? 600 : 400 }} onClick={() => setActiveTab(tab)}>{tab}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16, marginBottom: 16 }}>
            {displayedGetaways.map((item) => (
              <div key={item.city} style={{ padding: 8 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{item.city}</div>
                <div style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>{item.type}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" }}>
            <Button variant="tertiary" size="s" onClick={() => setShowAll(!showAll)}>{showAll ? "Show less" : "Show more"}</Button>
          </div>
        </div>
      </section>

      <footer style={{ padding: "48px 80px", background: "var(--color-surface-raised)", width: 1440, margin: "0 auto" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48, marginBottom: 48 }}>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Support</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {["Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern"].map((item) => (
                  <FooterLink key={item} onClick={() => showToast("Demo link — not active in prototype")}>{item}</FooterLink>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Hosting</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {["Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co‑host", "Refer a host"].map((item) => (
                  <FooterLink key={item} onClick={() => showToast("Demo link — not active in prototype")}>{item}</FooterLink>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Airbnb</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {["2026 Summer Release", "Newsroom", "New features", "Careers", "Investors", "Gift cards", "Airbnb emergency hotline", "Trip insurance"].map((item) => (
                  <FooterLink key={item} onClick={() => showToast("Demo link — not active in prototype")}>{item}</FooterLink>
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

      <DemoModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <ToastContainer toasts={toasts} />
    </div>
  );
}
