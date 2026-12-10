import { useState, useCallback, type ReactNode } from "react";
import { Button } from "../src/components/Button";

export function navigate(path: string) {
  window.location.href = path;
}

export function DemoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.4)",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "var(--color-bg)",
          borderRadius: 12,
          padding: "24px 32px",
          maxWidth: 400,
          width: "90%",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <p style={{ fontSize: 16, marginBottom: 24, color: "var(--color-text)", lineHeight: 1.5 }}>
          This is a demo prototype — account sign-in is not required.
        </p>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Button variant="primary" size="s" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

export function NavButtons({ onSignUp }: { onSignUp: () => void }) {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Button variant="tertiary" size="s" onClick={onSignUp}>
        Sign up
      </Button>
      <Button variant="tertiary" size="s" onClick={onSignUp}>
        Log in
      </Button>
    </div>
  );
}

type ToastItem = { id: number; message: string };

let toastId = 0;

export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const showToast = useCallback((message: string) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);
  return { toasts, showToast };
}

export function ToastContainer({ toasts }: { toasts: ToastItem[] }) {
  if (!toasts.length) return null;
  return (
    <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 1001, display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            background: "var(--color-text)",
            color: "var(--color-bg)",
            padding: "12px 24px",
            borderRadius: 8,
            fontSize: 14,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            whiteSpace: "nowrap",
          }}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

export function FooterLink({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <li
      style={{
        marginBottom: 12,
        fontSize: 14,
        color: "var(--color-text-secondary)",
        cursor: "pointer",
        textDecoration: hovered ? "underline" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {children}
    </li>
  );
}
