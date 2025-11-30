import { useState, useEffect } from "react";
import dash from "../assets/dashboard.jpg";

const EMERGENCY_OPTIONS = [
  "Domestic Violence",
  "Sexual Assault / Rape",
  "Dowry Violence",
  "Human Trafficking & Forced Prostitution",
  "Severe Stalking & Threats (including acid attack threats)",
  "Acid Attacks",
  "Child Sexual Abuse",
  "Marital Rape (Severe Cases)",
  "Others",
];

const STATUS_MESSAGES = [
  null, // index 0 not used
  "Request sent to SafeHeaven emergency team…",
  "Accessing your live location (with your permission)…",
  "Live location securely shared with nearby helpers.",
  "Help is on the way. Stay as safe as you can.",
];

export default function Dashboard() {
  const [selectedType, setSelectedType] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [progressStep, setProgressStep] = useState(0);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState("");
  const [locationRequested, setLocationRequested] = useState(false);

  // When user clicks an emergency bubble
  const handleSelectType = (type) => {
    setSelectedType(type);
    setShowConfirm(true);
    setConfirmed(false);
    setProgressStep(0);
    setDescription("");
    setLocation(null);
    setLocationError("");
    setLocationRequested(false);
  };

  const handleCancelConfirm = () => {
    setShowConfirm(false);
    setSelectedType(null);
    setConfirmed(false);
    setProgressStep(0);
  };

  const handleProceedConfirm = () => {
    setShowConfirm(false);
    setConfirmed(true);
    setProgressStep(1); // start with "request sent"
  };

  // Progress the status messages one-by-one
  useEffect(() => {
    if (!confirmed) return;
    if (progressStep >= 4) return;

    const timer = setTimeout(() => {
      setProgressStep((prev) => Math.min(prev + 1, 4));
    }, 2000);

    return () => clearTimeout(timer);
  }, [confirmed, progressStep]);

  // Request live location when we reach step 2 (accessing location)
  useEffect(() => {
    if (!confirmed) return;
    if (progressStep < 2) return;
    if (locationRequested) return;

    setLocationRequested(true);

    if (!navigator.geolocation) {
      setLocationError("Location services are not supported on this device.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => {
        console.error(err);
        setLocationError("Unable to access your live location. Please check permissions.");
      }
    );
  }, [confirmed, progressStep, locationRequested]);

  return (
    <main className="container hero">
      <div className="hero-grid">
        <section>
          {/* EMERGENCY title */}
          <h1
            style={{
              color: "#ff1744",
              fontSize: "3rem",
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            EMERGENCY
          </h1>
          <p style={{ fontSize: "1.05rem", fontWeight: 600, color: "#c62828" }}>
            If you are in immediate danger, use this page to raise an emergency alert.
          </p>
          <p>
            Choose the situation that best describes what you are going through. We’ll
            capture your details, request your live location, and indicate that help is
            on the way.
          </p>
          <div
            className="card"
            style={{
              marginTop: 16,
              borderLeft: "6px solid #ff1744",
              background:
                "linear-gradient(90deg, rgba(255,23,68,0.12), rgba(255,255,255,0.9))",
            }}
          >
            ⚠️ Your safety matters most. If possible, keep your phone charged and close
            by. If you must leave, take it with you.
          </div>
        </section>
        <aside className="illus">
          <img src={dash} alt="Emergency support illustration" />
        </aside>
      </div>

      {/* EMERGENCY TYPE BUBBLES */}
      <section style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#e53935" }}>Choose Your Emergency Type</h2>
        <p style={{ color: "#6b5f68", maxWidth: "700px" }}>
          Tap one of the options below. If you’re not sure, choose{" "}
          <strong>Others</strong> and explain in your own words.
        </p>

        <div
          style={{
            marginTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            gap: "14px",
          }}
        >
          {EMERGENCY_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelectType(opt)}
              style={{
                border: "none",
                padding: "10px 18px",
                borderRadius: "999px",
                background:
                  selectedType === opt
                    ? "linear-gradient(90deg,#ff1744,#ff9800)"
                    : "rgba(255,255,255,0.9)",
                color: selectedType === opt ? "#fff" : "#c62828",
                fontWeight: 600,
                boxShadow: "0 6px 16px rgba(255, 82, 82, 0.25)",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      </section>

      {/* CONFIRMATION CARD */}
      {showConfirm && selectedType && (
        <section
          style={{
            marginTop: "30px",
            maxWidth: "600px",
            background: "#ffeef4",
            padding: "20px",
            borderRadius: "18px",
            boxShadow: "var(--shadow)",
          }}
        >
          <h3 style={{ color: "#d32f2f" }}>Confirm Emergency Type</h3>
          <p style={{ marginTop: "8px", color: "#6b5f68" }}>
            You selected: <strong>{selectedType}</strong>
          </p>
          <p style={{ marginTop: "4px", color: "#6b5f68" }}>
            Only proceed if this is a real emergency and you feel unsafe. You can cancel
            if you tapped this by mistake.
          </p>
          <div style={{ marginTop: "14px", display: "flex", gap: "10px" }}>
            <button
              type="button"
              className="btn"
              style={{ background: "linear-gradient(90deg,#ff1744,#ff9100)" }}
              onClick={handleProceedConfirm}
            >
              Yes, this is an emergency
            </button>
            <button
              type="button"
              className="btn"
              style={{ background: "#fff", color: "#d32f2f" }}
              onClick={handleCancelConfirm}
            >
              No, go back
            </button>
          </div>
        </section>
      )}

      {/* EMERGENCY DETAILS + STATUS + MAP */}
      {confirmed && selectedType && (
        <section
          style={{
            marginTop: "30px",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)",
            gap: "24px",
            alignItems: "flex-start",
          }}
        >
          {/* Description column */}
          <div
            style={{
              background: "#ffeef4",
              padding: "20px",
              borderRadius: "18px",
              boxShadow: "var(--shadow)",
            }}
          >
            <h3 style={{ color: "#e53935" }}>{selectedType} – Emergency Report</h3>
            <p style={{ color: "#6b5f68", marginTop: "6px" }}>
              If it is safe to do so, briefly describe what is happening. Avoid sharing
              information that could be seen by your abuser if they have your phone.
            </p>
            <textarea
              rows="6"
              className="input"
              style={{ marginTop: "14px" }}
              placeholder="Describe what is happening, who is involved, and any immediate danger (weapons, injuries, etc.)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Status + Map column */}
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "18px",
              boxShadow: "var(--shadow)",
            }}
          >
            <h3 style={{ color: "#e53935" }}>Emergency Status</h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                marginTop: "10px",
                marginBottom: "16px",
              }}
            >
              {STATUS_MESSAGES.map((msg, index) => {
                if (!msg || index === 0) return null;
                const active = progressStep >= index;
                return (
                  <li
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginBottom: "6px",
                      opacity: active ? 1 : 0.4,
                    }}
                  >
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        marginRight: 8,
                        background: active ? "#ff1744" : "#ffcdd2",
                      }}
                    />
                    <span
                      style={{
                        fontSize: "0.9rem",
                        color: active ? "#4e1620" : "#8d6e63",
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      {msg}
                    </span>
                  </li>
                );
              })}
            </ul>

            {/* Location / Map */}
            <div
              style={{
                marginTop: "10px",
                borderTop: "1px solid #ffd4dc",
                paddingTop: "10px",
              }}
            >
              <h4 style={{ color: "#e53935", marginBottom: "6px" }}>
                Your Live Location
              </h4>
              {!location && !locationError && (
                <p style={{ fontSize: "0.85rem", color: "#6b5f68" }}>
                  Waiting for your permission to access location… If prompted by your
                  browser, please tap <strong>Allow</strong>.
                </p>
              )}

              {locationError && (
                <p style={{ fontSize: "0.85rem", color: "#d32f2f" }}>
                  {locationError}
                </p>
              )}

              {location && (
                <div style={{ marginTop: "8px" }}>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "#6b5f68",
                      marginBottom: "6px",
                    }}
                  >
                    Location locked. This is an approximate view of where you are now.
                  </p>
                  <div
                    style={{
                      borderRadius: "16px",
                      overflow: "hidden",
                      boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                    }}
                  >
                    <iframe
                      title="Live location map"
                      src={`https://www.google.com/maps?q=${location.lat},${location.lng}&z=15&output=embed`}
                      width="100%"
                      height="260"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

