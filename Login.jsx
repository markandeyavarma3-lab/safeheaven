import { useState } from "react";

export default function Login() {
  const [mode, setMode] = useState("login"); // "login" | "register"

  const [loginForm, setLoginForm] = useState({
    email: "",
    phone: "",
    password: "",
  });

  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    locationSharing: "", // "accept" | "decline"
    passKey: "",
    digilocker: "", // "start" | "later" | ""
    password: "",
    confirmPassword: "",
  });

  // ---- handlers ----
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    let val = value;

    // for radio
    if (type === "radio") {
      val = value;
    }

    setRegisterForm((prev) => ({ ...prev, [name]: val }));
  };

  // ---- submit: LOGIN ----
  const handleLoginSubmit = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("safeheaven_user"));
    if (!storedUser) {
      alert("No user found. Please register first.");
      return;
    }

    const identifier =
      loginForm.email.trim() !== ""
        ? loginForm.email.trim()
        : loginForm.phone.trim();

    if (!identifier) {
      alert("Please enter either email or mobile number to login.");
      return;
    }

    const matchesIdentifier =
      storedUser.email === identifier || storedUser.phone === identifier;

    if (!matchesIdentifier) {
      alert("Email / mobile does not match any registered user.");
      return;
    }

    if (storedUser.password !== loginForm.password) {
      alert("Incorrect password.");
      return;
    }

    // Simple login flag (optional for later use)
    localStorage.setItem("safeheaven_logged_in", "true");

    alert("Logged in successfully ✅");
    console.log("Logged in user:", storedUser);
  };

  // ---- submit: REGISTER (NEW USER) ----
  const handleRegisterSubmit = (e) => {
    e.preventDefault();

    const {
      name,
      email,
      phone,
      address,
      locationSharing,
      passKey,
      digilocker,
      password,
      confirmPassword,
    } = registerForm;

    // basic validations
    if (!name.trim() || !email.trim() || !address.trim()) {
      alert("Name, email and address are required.");
      return;
    }

    if (locationSharing !== "accept") {
      alert("To use SafeHeaven, location sharing must be accepted for your safety.");
      return;
    }

    if (!passKey.trim()) {
      alert("Please set your secret pass key.");
      return;
    }

    if (!password.trim()) {
      alert("Please choose a password.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    // Save user
    const newUser = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      locationSharing,
      passKey: passKey.trim(),
      digilockerChoice: digilocker, // purely informational
      password,
    };

    localStorage.setItem("safeheaven_user", JSON.stringify(newUser));

    alert("Account registered successfully 💖");

    // after registration go back to login mode
    setMode("login");
    setLoginForm({
      email: newUser.email, // prefill login with email
      phone: "",
      password: "",
    });
  };

  // choose which submit handler to use
  const handleSubmit = (e) => {
    if (mode === "login") {
      handleLoginSubmit(e);
    } else {
      handleRegisterSubmit(e);
    }
  };

  return (
    <main
      className="container hero"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
      }}
    >
      <h1>
        {mode === "login"
          ? "Login to SafeHeaven 💗"
          : "New User Registration 💗"}
      </h1>

      {/* toggle buttons for modes */}
      <div
        style={{
          marginTop: "16px",
          display: "flex",
          gap: "10px",
          marginBottom: "4px",
        }}
      >
        <button
          type="button"
          className="btn"
          style={{
            padding: "8px 16px",
            opacity: mode === "login" ? 1 : 0.6,
          }}
          onClick={() => setMode("login")}
        >
          Login
        </button>
        <button
          type="button"
          className="btn"
          style={{
            padding: "8px 16px",
            opacity: mode === "register" ? 1 : 0.6,
          }}
          onClick={() => setMode("register")}
        >
          New User
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#ffeef4",
          padding: "24px",
          borderRadius: "22px",
          boxShadow: "var(--shadow)",
          marginTop: "20px",
          maxWidth: "450px",
          width: "100%",
        }}
      >
        {mode === "login" ? (
          <>
            {/* LOGIN VIEW */}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Enter your email"
              value={loginForm.email}
              onChange={handleLoginChange}
              disabled={loginForm.phone.trim() !== ""} // disable if phone filled
            />

            <label className="label" style={{ marginTop: "16px" }}>
              Mobile Number
            </label>
            <input
              name="phone"
              type="tel"
              className="input"
              placeholder="Enter your mobile number"
              value={loginForm.phone}
              onChange={handleLoginChange}
              disabled={loginForm.email.trim() !== ""} // disable if email filled
            />

            <label className="label" style={{ marginTop: "16px" }}>
              Password
            </label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Enter your password"
              value={loginForm.password}
              onChange={handleLoginChange}
            />
          </>
        ) : (
          <>
            {/* REGISTER VIEW */}
            <label className="label">Full Name</label>
            <input
              name="name"
              className="input"
              placeholder="Enter your name"
              value={registerForm.name}
              onChange={handleRegisterChange}
            />

            <label className="label" style={{ marginTop: "16px" }}>
              Mobile Number
            </label>
            <input
              name="phone"
              type="tel"
              className="input"
              placeholder="Enter your mobile number"
              value={registerForm.phone}
              onChange={handleRegisterChange}
            />

            <label className="label" style={{ marginTop: "16px" }}>
              Gmail
            </label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Enter your Gmail"
              value={registerForm.email}
              onChange={handleRegisterChange}
            />

            <label className="label" style={{ marginTop: "16px" }}>
              Address
            </label>
            <textarea
              name="address"
              rows="3"
              className="input"
              placeholder="Enter your address"
              value={registerForm.address}
              onChange={handleRegisterChange}
            />

            {/* location sharing accept/decline */}
            <label className="label" style={{ marginTop: "16px" }}>
              Live Location Sharing
            </label>
            <div style={{ display: "flex", gap: "16px", marginTop: "4px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <input
                  type="radio"
                  name="locationSharing"
                  value="accept"
                  checked={registerForm.locationSharing === "accept"}
                  onChange={handleRegisterChange}
                />
                Accept
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <input
                  type="radio"
                  name="locationSharing"
                  value="decline"
                  checked={registerForm.locationSharing === "decline"}
                  onChange={handleRegisterChange}
                />
                Decline
              </label>
            </div>
            <p style={{ fontSize: "0.8rem", color: "#6b5f68", marginTop: "4px" }}>
              * For your safety, SafeHeaven requires live location sharing to be
              accepted to complete registration.
            </p>

            {/* pass key */}
            <label className="label" style={{ marginTop: "16px" }}>
              Secret Pass Key
            </label>
            <input
              name="passKey"
              type="password"
              className="input"
              placeholder="Set a secret pass key (for history access)"
              value={registerForm.passKey}
              onChange={handleRegisterChange}
            />

            {/* DigiLocker optional */}
            <label className="label" style={{ marginTop: "16px" }}>
              Verify with DigiLocker (optional)
            </label>
            <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
              <button
                type="button"
                className="btn"
                style={{
                  padding: "6px 12px",
                  opacity: registerForm.digilocker === "start" ? 1 : 0.7,
                }}
                onClick={() =>
                  setRegisterForm((prev) => ({
                    ...prev,
                    digilocker:
                      prev.digilocker === "start" ? "" : "start",
                  }))
                }
              >
                Start process
              </button>
              <button
                type="button"
                className="btn"
                style={{
                  padding: "6px 12px",
                  opacity: registerForm.digilocker === "later" ? 1 : 0.7,
                }}
                onClick={() =>
                  setRegisterForm((prev) => ({
                    ...prev,
                    digilocker:
                      prev.digilocker === "later" ? "" : "later",
                  }))
                }
              >
                Later
              </button>
            </div>
            <p style={{ fontSize: "0.8rem", color: "#6b5f68", marginTop: "4px" }}>
              You can skip DigiLocker now and verify later. This will not block
              your registration.
            </p>

            {/* password fields */}
            <label className="label" style={{ marginTop: "16px" }}>
              Password
            </label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Create a password"
              value={registerForm.password}
              onChange={handleRegisterChange}
            />

            <label className="label" style={{ marginTop: "16px" }}>
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type="password"
              className="input"
              placeholder="Re-enter password"
              value={registerForm.confirmPassword}
              onChange={handleRegisterChange}
            />
          </>
        )}

        <button className="btn" style={{ marginTop: "20px" }}>
          {mode === "login" ? "Login" : "Register"}
        </button>
      </form>
    </main>
  );
}

