import { useState, useEffect } from "react";

export default function Navbar({
  activeTrip,
  trips,
  onTripChange,
  onCreateTrip,
  onThemeToggle,
  theme,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [showTripMenu, setShowTripMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 24px",
        gap: "12px",
        background: scrolled ? "var(--nav-bg)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled
          ? "1px solid var(--border)"
          : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <div
        style={{
          fontFamily: "var(--font-head)",
          fontSize: "18px",
          fontWeight: 700,
          color: "var(--text-1)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span>✈</span>
        Trip<span style={{ color: "var(--accent)" }}>Tally</span>
      </div>

      {/* Trip selector */}
      <div style={{ position: "relative" }}>
        <button
          onClick={() => setShowTripMenu((v) => !v)}
          style={{
            background: "var(--bg-raised)",
            border: "1px solid var(--border-2)",
            borderRadius: "var(--r2)",
            padding: "7px 14px",
            color: "var(--text-1)",
            fontSize: "12px",
            fontWeight: 500,
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          {activeTrip?.name || "Select Trip"}{" "}
          <span style={{ color: "var(--text-3)", fontSize: "10px" }}>▾</span>
        </button>

        {showTripMenu && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 6px)",
              left: 0,
              background: "var(--bg-surface)",
              border: "1px solid var(--border-2)",
              borderRadius: "var(--r2)",
              minWidth: "180px",
              boxShadow: "var(--shadow)",
              zIndex: 200,
              padding: "4px 0",
            }}
          >
            {trips.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  onTripChange(t.id);
                  setShowTripMenu(false);
                }}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "8px 14px",
                  background:
                    t.id === activeTrip?.id
                      ? "var(--accent-bg)"
                      : "transparent",
                  border: "none",
                  color:
                    t.id === activeTrip?.id ? "var(--accent)" : "var(--text-1)",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "var(--bg-hover)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background =
                    t.id === activeTrip?.id
                      ? "var(--accent-bg)"
                      : "transparent")
                }
              >
                {t.name}
              </button>
            ))}
            <div
              style={{ borderTop: "1px solid var(--border)", margin: "4px 0" }}
            />
            <button
              onClick={() => {
                onCreateTrip();
                setShowTripMenu(false);
              }}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "8px 14px",
                background: "transparent",
                border: "none",
                color: "var(--accent)",
                fontSize: "12px",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--accent-bg)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              + New Trip
            </button>
          </div>
        )}
      </div>

      {/* Right controls */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <button
          onClick={onThemeToggle}
          style={{
            background: "var(--bg-raised)",
            border: "1px solid var(--border-2)",
            borderRadius: "var(--r2)",
            padding: "7px 10px",
            color: "var(--text-1)",
            fontSize: "14px",
          }}
          title="Toggle theme"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}
