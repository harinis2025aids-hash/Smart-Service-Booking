
import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL;

function App() {
  const [page, setPage] = useState("login");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [bookingDate, setBookingDate] = useState("");
  const [address, setAddress] = useState("");
  const [selectedService, setSelectedService] = useState("");

  const [problem, setProblem] = useState("");
  const [recommendation, setRecommendation] = useState("");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  useEffect(() => {
    if (token) {
      setPage("home");
      loadServices();
      loadBookings();
    }
  }, []);

  async function register(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      setMessage(data.message || "Registration completed");
      if (res.ok) setPage("login");
    } catch {
      setMessage("Cannot connect to backend. Check port 5000.");
    }
  }

  async function login(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);
      setMessage("Login successful!");
      setPage("home");
      loadServices();
      loadBookings();
    } catch {
      setMessage("Cannot connect to backend.");
    }
  }

  async function loadServices() {
    try {
      const res = await fetch(`${API}/services`);
      const data = await res.json();
      if (res.ok) setServices(data);
    } catch {
      setMessage("Could not load services.");
    }
  }

  async function loadBookings() {
    try {
      const res = await fetch(`${API}/bookings/my`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setBookings(data);
    } catch {
      setMessage("Could not load bookings.");
    }
  }

  async function bookService(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/bookings`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          service: selectedService,
          bookingDate: new Date(bookingDate).toISOString(),
          address
        })
      });
      const data = await res.json();
      setMessage(data.message || "Booking request completed");
      if (res.ok) {
        setAddress("");
        setBookingDate("");
        loadBookings();
        setPage("bookings");
      }
    } catch {
      setMessage("Booking failed. Check your backend.");
    }
  }

  async function getRecommendation(e) {
    e.preventDefault();
    setRecommendation("");
    try {
      const res = await fetch(`${API}/ai/recommend`, {
        method: "POST",
        headers,
        body: JSON.stringify({ problem })
      });
      const data = await res.json();
      if (res.ok) {
        setRecommendation(data.recommendation);
      } else {
        setMessage(data.message || "AI recommendation failed");
      }
    } catch {
      setMessage("AI service is unavailable.");
    }
  }

  function logout() {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    setPage("login");
    setMessage("Logged out successfully");
  }

  const styles = {
    app: {
      minHeight: "100vh",
      background: "#f1f5f9",
      fontFamily: "Arial, sans-serif",
      color: "#172554"
    },
    header: {
      background: "#172554",
      color: "white",
      padding: "22px 7%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 12
    },
    main: {
      maxWidth: 1050,
      margin: "35px auto",
      padding: "0 20px"
    },
    card: {
      background: "white",
      padding: 24,
      borderRadius: 14,
      boxShadow: "0 4px 15px #00000010",
      marginBottom: 20
    },
    input: {
      width: "100%",
      padding: 12,
      margin: "8px 0 16px",
      border: "1px solid #cbd5e1",
      borderRadius: 7,
      boxSizing: "border-box",
      fontSize: 15
    },
    button: {
      background: "#2563eb",
      color: "white",
      border: 0,
      padding: "12px 20px",
      borderRadius: 7,
      cursor: "pointer",
      fontWeight: "bold"
    },
    nav: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap",
      marginBottom: 25
    },
    navButton: {
      background: "#dbeafe",
      color: "#1e3a8a",
      border: 0,
      padding: "11px 16px",
      borderRadius: 7,
      cursor: "pointer"
    }
  };

  function field(label, value, setter, type = "text") {
    return (
      <label>
        {label}
        <input
          style={styles.input}
          type={type}
          value={value}
          onChange={e => setter(e.target.value)}
          required
        />
      </label>
    );
  }

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div>
          <h2 style={{ margin: 0 }}>Smart Service Booking</h2>
          <small>Smart solutions for your everyday needs</small>
        </div>
        {token && (
          <button onClick={logout} style={{ ...styles.button, background: "#dc2626" }}>
            Logout
          </button>
        )}
      </header>

      <main style={styles.main}>
        {message && (
          <div style={{ ...styles.card, background: "#eff6ff" }}>
            {message}
            <button
              onClick={() => setMessage("")}
              style={{ float: "right", border: 0, background: "transparent", cursor: "pointer" }}
            >
              ✕
            </button>
          </div>
        )}

        {!token ? (
          <div style={{ ...styles.card, maxWidth: 430, margin: "50px auto" }}>
            <h2>{page === "register" ? "Create Account" : "Welcome Back"}</h2>
            <p>Access your service bookings in one place.</p>

            <form onSubmit={page === "register" ? register : login}>
              {page === "register" &&
                field("Full Name", name, setName)}
              {field("Email Address", email, setEmail, "email")}
              {field("Password", password, setPassword, "password")}

              <button style={{ ...styles.button, width: "100%" }}>
                {page === "register" ? "Register" : "Login"}
              </button>
            </form>

            <p>
              {page === "register" ? "Already have an account?" : "New customer?"}
              <button
                onClick={() => {
                  setMessage("");
                  setPage(page === "register" ? "login" : "register");
                }}
                style={{ border: 0, background: "none", color: "#2563eb", cursor: "pointer" }}
              >
                {page === "register" ? " Login" : " Register"}
              </button>
            </p>
          </div>
        ) : (
          <>
            <h1>Customer Dashboard</h1>
            <p>Welcome! Manage your services and bookings here.</p>

            <div style={styles.nav}>
              {[
                ["home", "Services"],
                ["book", "Book a Service"],
                ["bookings", "My Bookings"],
                ["ai", "AI Assistant"]
              ].map(([value, label]) => (
                <button
                  key={value}
                  onClick={() => {
                    setPage(value);
                    setMessage("");
                    if (value === "bookings") loadBookings();
                  }}
                  style={styles.navButton}
                >
                  {label}
                </button>
              ))}
            </div>

            {page === "home" && (
              <>
                <h2>Available Services</h2>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
                  gap: 18
                }}>
                  {services.map(service => (
                    <div key={service._id} style={styles.card}>
                      <h3>{service.name}</h3>
                      <p>{service.description}</p>
                      <p><b>Category:</b> {service.category}</p>
                      <p><b>Price:</b> ₹{service.price}</p>
                      <p><b>Duration:</b> {service.duration} minutes</p>
                      <button
                        style={styles.button}
                        onClick={() => {
                          setSelectedService(service._id);
                          setPage("book");
                        }}
                      >
                        Book Now
                      </button>
                    </div>
                  ))}
                </div>
                {services.length === 0 && (
                  <div style={styles.card}>
                    No services available. Add a service using your backend API first.
                  </div>
                )}
              </>
            )}

            {page === "book" && (
              <div style={styles.card}>
                <h2>Book a Service</h2>
                <form onSubmit={bookService}>
                  <label>Select Service</label>
                  <select
                    style={styles.input}
                    value={selectedService}
                    onChange={e => setSelectedService(e.target.value)}
                    required
                  >
                    <option value="">Choose a service</option>
                    {services.map(s => (
                      <option key={s._id} value={s._id}>
                        {s.name} - ₹{s.price}
                      </option>
                    ))}
                  </select>

                  {field("Booking Date and Time", bookingDate, setBookingDate, "datetime-local")}
                  {field("Service Address", address, setAddress)}

                  <button style={styles.button}>Confirm Booking</button>
                </form>
              </div>
            )}

            {page === "bookings" && (
              <>
                <h2>My Bookings</h2>
                {bookings.map(booking => (
                  <div key={booking._id} style={styles.card}>
                    <h3>{booking.service?.name || "Service"}</h3>
                    <p>Booking Date: {new Date(booking.bookingDate).toLocaleString()}</p>
                    <p>Address: {booking.address}</p>
                    <p>Price: ₹{booking.totalPrice}</p>
                    <p>Status: <b>{booking.status}</b></p>
                  </div>
                ))}
                {bookings.length === 0 && (
                  <div style={styles.card}>You have no bookings yet.</div>
                )}
              </>
            )}

            {page === "ai" && (
              <div style={styles.card}>
                <h2>AI Service Assistant</h2>
                <p>Describe your problem. Our AI will suggest a suitable service.</p>
                <form onSubmit={getRecommendation}>
                  <textarea
                    style={{ ...styles.input, minHeight: 120 }}
                    value={problem}
                    onChange={e => setProblem(e.target.value)}
                    placeholder="Example: My AC is not cooling properly..."
                    required
                  />
                  <button style={styles.button}>Get AI Recommendation</button>
                </form>
                {recommendation && (
                  <div style={{ background: "#eff6ff", padding: 18, borderRadius: 10, marginTop: 20 }}>
                    <h3>AI Recommendation</h3>
                    <p style={{ whiteSpace: "pre-wrap" }}>{recommendation}</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>

      <footer style={{ textAlign: "center", padding: 25, color: "#64748b" }}>
        © 2026 Smart Service Booking | All Rights Reserved
      </footer>
    </div>
  );
}

export default App;
