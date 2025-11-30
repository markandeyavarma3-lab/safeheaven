import hero from "../assets/hero.jpg";

export default function Home() {
  return (
    <main className="container hero" role="main">
      {/* --- HERO SECTION --- */}
      <div className="hero-grid">
        <section>
          <h1>SAFE HEAVEN</h1>

          <h2
            style={{
              color: "#e24d7a",
              fontSize: "1.4rem",
              marginTop: "6px",
            }}
          >
            A Gender-Responsive Mechanism to Combat Domestic Violence
          </h2>

          <p style={{ marginTop: "10px" }}>
            Empowering survivors with safe reporting, immediate protection, and
            access to essential support services — designed especially for
            domestic violence survivors across India.
          </p>

          {/* HERO CTAs */}
          <div
            style={{
              marginTop: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              alignItems: "flex-start",
            }}
          >
            {/* BIG EMERGENCY BUTTON */}
            <button
              className="cta"
              style={{
                background:
                  "linear-gradient(90deg, #ff1744, #ff9800)", // bold red-orange
                fontSize: "2.2rem",
                padding: "18px 40px",
                borderRadius: "999px",
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                boxShadow: "0 10px 25px rgba(255, 23, 68, 0.35)",
              }}
              onClick={() => (window.location.href = "/dashboard")}
            >
              EMERGENCY
            </button>

            {/* Secondary Actions */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              {/* Get Help Now */}
              <button
                className="cta"
                onClick={() => (window.location.href = "/report")}
              >
                Get Help Now
              </button>

              {/* Get Started */}
              <button
                className="cta"
                style={{
                  background: "transparent",
                  color: "#e24d7a",
                  border: "2px solid #e24d7a",
                }}
                onClick={() => (window.location.href = "/login")}
              >
                Get Started
              </button>
            </div>
          </div>
        </section>

        <aside className="illus" aria-label="Hero Illustration">
          <img src={hero} alt="Empowered woman illustration" />
        </aside>
      </div>

      {/* --- WHY SAFE HEAVEN? --- */}
      <section style={{ marginTop: "60px", textAlign: "center" }}>
        <h2 style={{ color: "#e24d7a" }}>Why SAFE HEAVEN?</h2>

        <p
          style={{
            color: "#6b5f68",
            maxWidth: "750px",
            margin: "10px auto",
          }}
        >
          Domestic violence is a silent crisis. SAFE HEAVEN is built to make
          support, protection, and justice more accessible for every survivor.
        </p>

        <div
          className="grid"
          style={{
            marginTop: "30px",
            alignItems: "stretch",
          }}
        >
          <div className="support-card">
            <h3>📊 High Prevalence</h3>
            <p>
              Nearly <strong>30% of women</strong> experience some form of
              domestic violence — many never receive help.
            </p>
          </div>

          <div className="support-card">
            <h3>🏡 Limited Support Access</h3>
            <p>
              Rural and low-resource areas often lack accessible, survivor-friendly
              support systems.
            </p>
          </div>

          <div className="support-card">
            <h3>🤐 Social Stigma</h3>
            <p>
              Fear, shame, and family pressure silence victims and prevent them
              from seeking help.
            </p>
          </div>

          <div className="support-card">
            <h3>⚖️ Weak Legal Response</h3>
            <p>
              Survivors face slow processes, insensitive handling, and limited
              awareness of their rights.
            </p>
          </div>
        </div>
      </section>

      {/* --- ABOUT SAFE HEAVEN --- */}
      <section
        style={{
          marginTop: "70px",
          background: "#ffeef4",
          padding: "30px",
          borderRadius: "18px",
          boxShadow: "var(--shadow)",
        }}
      >
        <h2 style={{ color: "#cc3c68", textAlign: "center" }}>
          About SAFE HEAVEN
        </h2>

        <p
          style={{
            color: "#6b5f68",
            maxWidth: "850px",
            margin: "10px auto",
            textAlign: "center",
          }}
        >
          SAFE HEAVEN is a gender-responsive platform designed to offer{" "}
          <strong>immediate assistance</strong>,{" "}
          <strong>safe & confidential reporting</strong>,{" "}
          <strong>legal resources</strong>, and{" "}
          <strong>awareness tools</strong> for domestic violence survivors across
          India.
        </p>

        <div
          className="grid"
          style={{
            marginTop: "25px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "18px",
          }}
        >
          <div className="support-card">
            <h3>🛡️ Immediate Protection</h3>
            <p>Emergency pathways to seek help quickly, safely, and discreetly.</p>
          </div>

          <div className="support-card">
            <h3>🕊️ Safe & Confidential Reporting</h3>
            <p>
              Survivors can report incidents without public exposure or fear of
              retaliation.
            </p>
          </div>

          <div className="support-card">
            <h3>📚 Awareness & Education</h3>
            <p>Simple explanations of rights, laws, and support options.</p>
          </div>

          <div className="support-card">
            <h3>🤝 Resource Hub</h3>
            <p>Helplines, NGOs, legal aid, and mental health support in one space.</p>
          </div>
        </div>
      </section>

      {/* --- KEY FEATURES --- */}
      <section style={{ marginTop: "60px", textAlign: "center" }}>
        <h2 style={{ color: "#e24d7a" }}>What SAFE HEAVEN Offers</h2>

        <p
          style={{
            color: "#6b5f68",
            maxWidth: "750px",
            margin: "10px auto",
          }}
        >
          A blend of technology, empathy, and privacy — built for real-world
          safety.
        </p>

        <div className="grid" style={{ marginTop: "30px" }}>
          <div className="support-card">
            <h3>🚨 Emergency Help Button</h3>
            <p>
              Quickly raise an emergency alert and share critical information when
              you feel unsafe.
            </p>
          </div>

          <div className="support-card">
            <h3>ℹ️ Information Support</h3>
            <p>Learn about your legal rights and protection laws.</p>
          </div>

          <div className="support-card">
            <h3>📢 Awareness Tools</h3>
            <p>
              Educational content to identify abuse and understand healthy
              boundaries.
            </p>
          </div>

          <div className="support-card">
            <h3>📝 Safe Reporting Method</h3>
            <p>
              Share details at your pace, with full privacy and respect.
            </p>
          </div>
        </div>
      </section>

      {/* --- WORKFLOW SECTION --- */}
      <section style={{ marginTop: "60px", textAlign: "center" }}>
        <h2 style={{ color: "#e24d7a" }}>How SAFE HEAVEN Works</h2>

        <p
          style={{
            color: "#6b5f68",
            maxWidth: "700px",
            margin: "10px auto",
          }}
        >
          A simple, human-centered flow that puts your safety first.
        </p>

        <div
          style={{
            marginTop: "25px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "18px",
          }}
        >
          <div className="support-card">
            <h3>1️⃣ Identify</h3>
            <p>Recognize unsafe situations or threats.</p>
          </div>

          <div className="support-card">
            <h3>2️⃣ Report</h3>
            <p>Share what is happening confidentially.</p>
          </div>

          <div className="support-card">
            <h3>3️⃣ Support</h3>
            <p>Get connected to helplines & support systems.</p>
          </div>

          <div className="support-card">
            <h3>4️⃣ Protect</h3>
            <p>
              With proper help & planning, survivors move toward long-term
              safety.
            </p>
          </div>
        </div>
      </section>

      {/* --- FUTURE ENHANCEMENTS --- */}
      <section style={{ marginTop: "60px", textAlign: "center" }}>
        <h2 style={{ color: "#e24d7a" }}>Future Enhancements</h2>

        <p
          style={{
            color: "#6b5f68",
            maxWidth: "700px",
            margin: "10px auto",
          }}
        >
          SAFE HEAVEN is designed to grow with the needs of survivors across India.
        </p>

        <div
          className="grid"
          style={{
            marginTop: "25px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}
        >
          <div className="support-card">
            <h3>🚓 Police Service Integration (112)</h3>
            <p>One-touch emergency escalation integrated with official response services.</p>
          </div>

          <div className="support-card">
            <h3>🗺️ State-wise Helpline Network</h3>
            <p>Directory for district & city-specific helplines.</p>
          </div>

          <div className="support-card">
            <h3>🌐 Multi-Language Support</h3>
            <p>Interface available in multiple Indian languages.</p>
          </div>

          <div className="support-card">
            <h3>🏫 Educational Outreach</h3>
            <p>Awareness programs for schools and communities.</p>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIAL / EMPOWERMENT --- */}
      <section
        style={{
          marginTop: "70px",
          background: "#ffeef4",
          padding: "30px",
          borderRadius: "18px",
          boxShadow: "var(--shadow)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#cc3c68" }}>Your Voice Matters 💖</h2>

        <p
          style={{
            color: "#6b5f68",
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          “You are not weak for needing help. You are strong for choosing to rise
          above pain.”
          <br />
          Let SAFE HEAVEN walk beside you on this journey of courage and healing.
          <br />
          <br />
          🌸 Every small step you take is a victory — leading you closer to peace
          and strength.
          <br />
          🌈 You deserve happiness, freedom, and safety — never forget that you
          matter.
          <br />
          💖 You are the light — let SAFE HEAVEN be your support in the dark.
        </p>
      </section>

      {/* --- HELPLINES & CONTACT --- */}
      <section style={{ marginTop: "60px", textAlign: "center" }}>
        <h2 style={{ color: "#e24d7a" }}>Helplines & Contact</h2>

        <p
          style={{
            color: "#6b5f68",
            maxWidth: "700px",
            margin: "10px auto 20px",
          }}
        >
          If you're in immediate danger, call official helplines first — then use
          SAFE HEAVEN to document and plan safely.
        </p>

        <div
          className="support-card"
          style={{
            maxWidth: "520px",
            margin: "0 auto",
            textAlign: "left",
          }}
        >
          <p>
            <strong>Emergency Helpline:</strong> 112
          </p>

          <p>
            <strong>Women Helpline:</strong> 181
          </p>

          <p>
            <strong>Email:</strong> support@safeheaven.in
          </p>

          <button
            className="cta"
            style={{ marginTop: "16px" }}
            onClick={() => (window.location.href = "/report")}
          >
            Report Confidentially
          </button>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <section
        style={{
          marginTop: "60px",
          textAlign: "center",
          fontSize: "0.85rem",
          color: "#6b5f68",
        }}
      >
        <p style={{ fontWeight: 600, color: "#e24d7a" }}>SAFE HEAVEN</p>

        <p style={{ marginTop: "4px" }}>Home • About • Features • Contact</p>

        <p style={{ marginTop: "8px" }}>
          SAFE HEAVEN is a support initiative designed for awareness and
          reporting. All data remains confidential.
        </p>

        <p style={{ marginTop: "6px", marginBottom: "16px" }}>
          References: NCW • WCD • UN • NCRB
        </p>
      </section>

      <div className="footer-space" />
    </main>
  );
}


