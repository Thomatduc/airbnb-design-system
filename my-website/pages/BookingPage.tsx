import { useState } from "react";
import { Card } from "../../src/components/Card";
import { Button } from "../../src/components/Button";
import { navigate, DemoModal, NavButtons, useToast, ToastContainer, FooterLink } from "../shared";

export default function BookingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const { toasts, showToast } = useToast();

  return (
    <div style={{ fontFamily: "var(--font-sans)", width: 1440, margin: "0 auto" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 80px", borderBottom: "1px solid var(--color-border)", width: 1440, margin: "0 auto" }}>
        <div style={{ fontSize: 24, fontWeight: 700, color: "var(--color-primary)", cursor: "pointer" }} onClick={() => navigate("/")}>airbnb</div>
        <NavButtons onSignUp={() => setModalOpen(true)} />
      </nav>

      <section style={{ padding: "48px 80px", width: 1440, margin: "0 auto" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 64, marginBottom: 16, color: "var(--color-success)" }}>✓</div>
            <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8 }}>Booking confirmed!</h1>
            <p style={{ fontSize: 16, color: "var(--color-text-secondary)" }}>Your reservation at Luxury apartment with stunning city view is confirmed.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 32 }}>
            <Card>
              <div style={{ padding: 24 }}>
                <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Reservation details</h2>
                <div style={{ marginBottom: 24 }}><div style={{ fontSize: 12, fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: 8, textTransform: "uppercase" }}>Dates</div><div style={{ fontSize: 14 }}>Nov 15–20, 2024 (5 nights)</div></div>
                <div style={{ marginBottom: 24 }}><div style={{ fontSize: 12, fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: 8, textTransform: "uppercase" }}>Guests</div><div style={{ fontSize: 14 }}>2 guests</div></div>
                <div><div style={{ fontSize: 12, fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: 8, textTransform: "uppercase" }}>Confirmation code</div><div style={{ fontFamily: "monospace", fontSize: 16, fontWeight: 600 }}>ABC123XYZ</div></div>
              </div>
            </Card>
            <Card>
              <div style={{ padding: 24 }}>
                <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Price details</h2>
                <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", fontSize: 14 }}><span style={{ textDecoration: "underline", color: "var(--color-text-secondary)" }}>$189 x 5 nights</span><span>$945</span></div>
                <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", fontSize: 14 }}><span style={{ textDecoration: "underline", color: "var(--color-text-secondary)" }}>Cleaning fee</span><span>$50</span></div>
                <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", fontSize: 14 }}><span style={{ textDecoration: "underline", color: "var(--color-text-secondary)" }}>Airbnb service fee</span><span>$142</span></div>
                <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: 16, marginTop: 16, display: "flex", justifyContent: "space-between", fontWeight: 600, fontSize: 16 }}><span>Total (USD)</span><span>$1,137</span></div>
              </div>
            </Card>
          </div>

          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <Button variant="primary" size="l" style={{ minWidth: 200 }} onClick={() => navigate("/")}>View your trips</Button>
          </div>

          <Card>
            <div style={{ padding: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>What&apos;s next?</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: 14, color: "var(--color-text-secondary)" }}>
                {["Confirmation email sent to your inbox", "Add to your calendar", "Message your host to coordinate check-in", "Review house rules before your stay"].map((item) => (
                  <li key={item} style={{ marginBottom: 12, display: "flex", gap: 8 }}><span style={{ color: "var(--color-success)" }}>✓</span><span>{item}</span></li>
                ))}
              </ul>
            </div>
          </Card>

          <Card style={{ marginTop: 32, cursor: "pointer" }} onClick={() => navigate("/detail")}>
            <div style={{ padding: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Your accommodation</h3>
              <div style={{ display: "flex", gap: 24 }}>
                <div style={{ width: 120, height: 120, borderRadius: 8, flexShrink: 0, overflow: "hidden" }}>
                  <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600" alt="Luxury apartment" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Luxury apartment with stunning city view</div>
                  <div style={{ fontSize: 14, color: "var(--color-text-secondary)", marginBottom: 8 }}>Entire rental unit in Seoul, South Korea</div>
                  <div style={{ fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}><span>4.92</span><span style={{ color: "var(--color-text-secondary)" }}>· 128 reviews</span></div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <footer style={{ padding: "48px 80px", background: "var(--color-surface-raised)", marginTop: 48, width: 1440, margin: "0 auto" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48, marginBottom: 48 }}>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Support</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {["Help Center", "AirCover", "Travel insurance"].map((item) => (<FooterLink key={item} onClick={() => showToast("Demo link — not active in prototype")}>{item}</FooterLink>))}
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Hosting</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {["Airbnb your home", "AirCover for Hosts", "Hosting resources"].map((item) => (<FooterLink key={item} onClick={() => showToast("Demo link — not active in prototype")}>{item}</FooterLink>))}
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Airbnb</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {["Newsroom", "New features", "Careers"].map((item) => (<FooterLink key={item} onClick={() => showToast("Demo link — not active in prototype")}>{item}</FooterLink>))}
              </ul>
            </div>
          </div>
          <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: 24, fontSize: 12, color: "var(--color-text-secondary)" }}>© 2024 Airbnb, Inc. · Privacy · Terms · Sitemap</div>
        </div>
      </footer>

      <DemoModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <ToastContainer toasts={toasts} />
    </div>
  );
}
