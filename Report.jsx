import { useState, useEffect } from "react";

const PASS_KEY = "123"; // internal secret, not shown in UI

export default function Report() {
  // Example: read logged in user from localStorage (change key if needed)
  const storedUser =
    JSON.parse(localStorage.getItem("safeheaven_user")) || null;

  const userDetails = {
    name: storedUser?.name || "Hidden User",
    email: storedUser?.email || "hidden@example.com",
    phone: storedUser?.phone || "0000000000",
  };

  const [form, setForm] = useState({
    type: "",
    customIssue: "",
    description: "",
  });

  const [reports, setReports] = useState([]);

  // lock state
  const [passKeyInput, setPassKeyInput] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [historyMessage, setHistoryMessage] = useState("");

  // Load reports from localStorage on page load
  useEffect(() => {
    const savedReports = JSON.parse(localStorage.getItem("reports")) || [];
    setReports(savedReports);
  }, []);

  // Handle input changes (for type/customIssue/description)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handle report submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const statuses = ["Pending", "Under Review", "Solved"];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    const newReport = {
      ...form,
      name: userDetails.name,
      email: userDetails.email,
      phone: userDetails.phone,
      id: Date.now(),
      status: randomStatus,
      date: new Date().toLocaleString(),
    };

    const updatedReports = [...reports, newReport];
    setReports(updatedReports);
    localStorage.setItem("reports", JSON.stringify(updatedReports));

    alert("Your report has been safely submitted 💖");

    // reset only editable fields
    setForm({
      type: "",
      customIssue: "",
      description: "",
    });
  };

  // Unlock history using secret code
  const handleUnlockHistory = () => {
    if (passKeyInput === PASS_KEY) {
      setIsUnlocked(true);
      setHistoryMessage("");
      setPassKeyInput("");
    } else {
      setIsUnlocked(false);
      setHistoryMessage("No complaints report or incorrect code.");
    }
  };

  // Close history after opening
  const handleCloseHistory = () => {
    setIsUnlocked(false);
    setPassKeyInput("");
    setHistoryMessage("");
  };

  return (
    <main className="container hero">
      <h1>Report an Issue 🚨</h1>
      <p style={{ color: "#6b5f68", maxWidth: "700px" }}>
        You can confidentially report your issue here. Your data is safe and
        visible only to you.
      </p>

      {/* --- REPORT FORM --- */}
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#ffeef4",
          padding: "24px",
          borderRadius: "22px",
          boxShadow: "var(--shadow)",
          marginTop: "20px",
          maxWidth: "600px",
        }}
      >
        {/* Masked personal details – real values are used only in JS */}
        <label className="label">Full Name</label>
        <input
          name="name"
          className="input"
          value="******* (AUTO-FILLED)"
          readOnly
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Email ID
        </label>
        <input
          name="email"
          type="email"
          className="input"
          value="******* (AUTO-FILLED)"
          readOnly
        />

        <label className="label" style={{ marginTop: "16px" }}>
          Phone Number
        </label>
        <input
          name="phone"
          className="input"
          value="******* (AUTO-FILLED)"
          readOnly
        />

        {/* No Issue Title */}

        <label className="label" style={{ marginTop: "16px" }}>
          Type of Issue
        </label>
        <select
          name="type"
          className="input"
          value={form.type}
          onChange={handleChange}
        >
          <option value="">Select</option>
          <option>Harassment</option>
          <option>Domestic Violence</option>
          <option>Abuse</option>
          <option>Cyber Threat</option>
          <option value="Other">Other</option>
        </select>

        {form.type === "Other" && (
          <>
            <label className="label" style={{ marginTop: "16px" }}>
              Specify Issue
            </label>
            <input
              name="customIssue"
              className="input"
              placeholder="Describe your issue type"
              value={form.customIssue}
              onChange={handleChange}
            />
          </>
        )}

        <label className="label" style={{ marginTop: "16px" }}>
          Description
        </label>
        <textarea
          name="description"
          rows="5"
          className="input"
          placeholder="Describe what happened..."
          value={form.description}
          onChange={handleChange}
        />

        <button className="btn" style={{ marginTop: "20px" }}>
          Submit Report
        </button>
      </form>

      {/* --- REPORT HISTORY SECTION (LOCKED) --- */}
      <section style={{ marginTop: "60px", width: "100%" }}>
        <h2 style={{ color: "#e24d7a" }}>Your Report History 🗂️</h2>

        {/* Lock / helpline-style area */}
        {!isUnlocked && (
          <div
            style={{
              marginTop: "16px",
              maxWidth: "400px",
              background: "#ffeef4",
              padding: "16px",
              borderRadius: "16px",
              boxShadow: "var(--shadow)",
            }}
          >
            <p style={{ color: "#6b5f68", marginBottom: "8px" }}>
              For your safety, your report history is protected.  
              Enter the <strong>women helpline / support verification code</strong>{" "}
              shared with you to view updates.
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type="password"
                className="input"
                placeholder="Enter helpline verification code"
                value={passKeyInput}
                onChange={(e) => setPassKeyInput(e.target.value)}
              />
              <button
                type="button"
                className="btn"
                onClick={handleUnlockHistory}
              >
                Continue
              </button>
            </div>
            {historyMessage && (
              <p style={{ marginTop: "8px", color: "red", fontSize: "0.85rem" }}>
                {historyMessage}
              </p>
            )}
          </div>
        )}

        {/* Show reports only after correct code */}
        {isUnlocked && (
          <>
            <div style={{ marginTop: "16px", marginBottom: "10px" }}>
              <button
                type="button"
                className="btn"
                onClick={handleCloseHistory}
              >
                Close History
              </button>
            </div>

            {reports.length === 0 ? (
              <p style={{ color: "#6b5f68", marginTop: "8px" }}>
                No complaints report.
              </p>
            ) : (
              <div
                className="grid"
                style={{
                  marginTop: "10px",
                  gridTemplateColumns: "1fr",
                  gap: "15px",
                }}
              >
                {reports.map((report) => {
                  const heading =
                    report.type === "Other"
                      ? report.customIssue || "Other"
                      : report.type;

                  return (
                    <div
                      key={report.id}
                      className="support-card"
                      style={{
                        textAlign: "left",
                        background: "#fff",
                        padding: "20px",
                        borderRadius: "16px",
                        boxShadow: "var(--shadow)",
                      }}
                    >
                      <h3 style={{ color: "#cc3c68" }}>{heading}</h3>
                      <p>
                        <strong>Type:</strong>{" "}
                        {report.type === "Other"
                          ? report.customIssue
                          : report.type}
                      </p>
                      <p>
                        <strong>Date:</strong> {report.date}
                      </p>
                      <p>
                        <strong>Status:</strong>{" "}
                        <span
                          style={{
                            color:
                              report.status === "Solved"
                                ? "green"
                                : report.status === "Under Review"
                                ? "#e6a700"
                                : "red",
                            fontWeight: "bold",
                          }}
                        >
                          {report.status}
                        </span>
                      </p>
                      <p style={{ color: "#6b5f68" }}>{report.description}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
