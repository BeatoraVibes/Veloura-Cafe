import React, { useState } from "react";

const MENU_DATA = [
  {
    id: 1,
    name: "Kashmiri Saffron Kehwa Martini",
    category: "Beverages",
    price: 650,
    desc: "Artisan single-origin green tea infused with organic Kashmiri saffron strands, almond slivers, and premium distillates.",
    img: "kashmiri khawa.jpg",
  },
  {
    id: 2,
    name: "24k Gold Leaf Shahi Tukda",
    category: "Desserts",
    price: 850,
    desc: "Ghee-fried premium brioche soaked in saffron-infused rabri, topped with fresh silver and edible 24-karat gold foil.",
    img: "https://naturalicecreams.in/wp-content/uploads/2024/02/Artboard-1-copy-3-100.jpg",
  },
  {
    id: 3,
    name: "Truffle Malai Broccoli Galouti",
    category: "Kebabs",
    price: 950,
    desc: "Melt-in-your-mouth minced broccoli patties smoked with clove, enriched with white truffle oil and cream.",
    img: "https://www.mellowmasala.com/wp-content/uploads/2025/01/IMG_3463-500x500.jpeg",
  },
  {
    id: 4,
    name: "Wild Mushroom & Truffle Biryani",
    category: "Mains",
    price: 1450,
    desc: "Fragrant Daawat Basmati rice layered with slow-cooked porcini and shimeji mushrooms, sealed in a clay pot.",
    img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Edible Charcoal Butter Naan Tacos",
    category: "Fusion",
    price: 750,
    desc: "Activated charcoal infused mini naan bread pockets filled with pulled tandoori mock-duck and smoked makhani glaze.",
    img: "https://i0.wp.com/www.builicious.com/wp-content/uploads/2015/09/butter-chicken-naan-tacos-2.jpg?resize=250%2C250&ssl=1",
  },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");

  // Navigation View Toggle: 'lounge' or 'account'
  const [currentView, setCurrentView] = useState("lounge");

  // Advanced Interactive Features States
  const [isReserveOpen, setIsReserveOpen] = useState(false);
  const [reserveStep, setReserveStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    guests: "2",
  });
  const [confirmationCode, setConfirmationCode] = useState("");
  const [userPoints, setUserPoints] = useState(120);

  // Live Session Databases (Preserved while tab remains open)
  const [sessionBookings, setSessionBookings] = useState([]);
  const [sessionOrders, setSessionOrders] = useState([]);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id, change) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + change } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const filteredMenu =
    activeTab === "All"
      ? MENU_DATA
      : MENU_DATA.filter((item) => item.category === activeTab);
  const totalPrice = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const dynamicPointsEarned = Math.round(totalPrice * 0.1);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const uniqueId = Math.random().toString(16).substring(2, 6).toUpperCase();
    const code = `VEL-${uniqueId}-2026`;
    setConfirmationCode(code);

    // Log booking layout into local session history
    setSessionBookings((prev) => [
      {
        code,
        date: bookingData.date,
        time: bookingData.time,
        guests: bookingData.guests,
        timestamp: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
    setReserveStep(2);
  };

  return (
    <div>
      {/* 1. Header & Navigation HUD */}
      <nav className="nav-blur">
        <div className="veloura-container nav-flex">
          <div
            onClick={() => setCurrentView("lounge")}
            style={{ cursor: "pointer" }}
          >
            <div className="brand-title">VELOURA</div>
            <div className="brand-sub">Designed by Beatora Design</div>
          </div>
          <div className="nav-links">
            <span
              onClick={() => setCurrentView("lounge")}
              style={{
                cursor: "pointer",
                color: currentView === "lounge" ? "var(--accent-gold)" : "",
              }}
            >
              Lounge Home
            </span>
            <span
              onClick={() => setCurrentView("account")}
              style={{
                cursor: "pointer",
                color: currentView === "account" ? "var(--accent-gold)" : "",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              👤 Account Profile
            </span>
            <span
              style={{
                color: "var(--accent-gold)",
                fontSize: "11px",
                borderRight: "1px solid var(--border)",
                paddingRight: "16px",
                letterSpacing: "1px",
              }}
            >
              ✨ {userPoints} PTS
            </span>
            <button
              onClick={() => setIsCartOpen(true)}
              className="btn-gold"
              style={{ padding: "8px 16px" }}
            >
              Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)})
            </button>
          </div>
        </div>
      </nav>

      {/* RENDER VIEW CONTEXTS */}
      {currentView === "lounge" ? (
        <>
          {/* MAIN STOREFRONT VIEW */}
          {/* 2. Fullscreen Hero Section */}
          <header id="home" className="hero-section">
            <div className="veloura-container hero-content">
              <span className="hero-subtitle">Bespoke Gastronomy Lounge</span>
              <h1 className="hero-title">
                Where Indian Heritage Meets{" "}
                <span className="gold-gradient-text">Modern Luxury</span>
              </h1>
              <p
                style={{
                  color: "var(--text-muted)",
                  marginBottom: "32px",
                  fontWeight: "300",
                }}
              >
                Experience meticulously formulated modern flavor profiles, royal
                Awadhi preparations, and progressive plating sculpted by
                culinary artists.
              </p>
              <div>
                <button
                  className="btn-gold"
                  onClick={() => {
                    setIsReserveOpen(true);
                    setReserveStep(1);
                  }}
                >
                  Book Concierge Table
                </button>
                <button
                  className="btn-outline"
                  onClick={() => {
                    const el = document.getElementById("menu");
                    if (el) el.scrollIntoView();
                  }}
                >
                  Explore Menu
                </button>
              </div>
            </div>
          </header>

          {/* 3. Interactive Filtering Menu Section */}
          <section id="menu" className="veloura-container section-padding">
            <div className="section-header">
              <span
                style={{
                  color: "var(--accent-gold)",
                  textTransform: "uppercase",
                  fontSize: "12px",
                  letterSpacing: "2px",
                }}
              >
                Gourmet Selection
              </span>
              <h2>Our Curated Masterpieces</h2>
            </div>

            <div className="category-tabs">
              {[
                "All",
                "Beverages",
                "Desserts",
                "Kebabs",
                "Mains",
                "Fusion",
              ].map((tab) => (
                <button
                  key={tab}
                  className={`tab-btn ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="menu-grid">
              {filteredMenu.map((item) => (
                <div key={item.id} className="menu-card">
                  <div className="card-img-wrap">
                    <img src={item.img} alt={item.name} />
                    <span className="card-price">₹{item.price}</span>
                  </div>
                  <div className="card-body">
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                    <button
                      className="btn-gold"
                      style={{ width: "100%" }}
                      onClick={() => addToCart(item)}
                    >
                      Add to Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        /* --- DYNAMIC LIVE DASHBOARD ACCOUNT VIEW --- */
        <div
          className="veloura-container section-padding"
          style={{ paddingTop: "140px", minHeight: "80vh" }}
        >
          <div
            style={{
              borderBottom: "1px solid var(--border)",
              paddingBottom: "24px",
              marginBottom: "40px",
            }}
          >
            <span
              style={{
                color: "var(--accent-gold)",
                textTransform: "uppercase",
                fontSize: "11px",
                letterSpacing: "3px",
              }}
            >
              Sovereign Portal
            </span>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "42px",
                fontWeight: "400",
                marginTop: "6px",
              }}
            >
              Your Guest Profile
            </h2>
          </div>

          <div className="account-grid">
            {/* Left Column: Account Metadata Card */}
            <div className="account-card" style={{ padding: "32px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "var(--accent-gold-glow)",
                    border: "1px solid var(--accent-gold)",
                    display: "flex",
                    alignItems: "center",
                    justifyContext: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                  }}
                >
                  👑
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "22px",
                      margin: 0,
                    }}
                  >
                    Daksh Mistry
                  </h3>
                  <p
                    style={{
                      color: "var(--accent-gold)",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      marginTop: "2px",
                    }}
                  >
                    Premium Tier Member
                  </p>
                </div>
              </div>

              <div
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.05)",
                  paddingTop: "20px",
                  gap: "12px",
                  display: "flex",
                  flexDirection: "column",
                  fontSize: "13px",
                }}
              >
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span style={{ color: "var(--text-muted)" }}>
                    Location Link:
                  </span>
                  <span>Mumbai Corridor, MH</span>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span style={{ color: "var(--text-muted)" }}>
                    Registered Email:
                  </span>
                  <span>dakshm31007@gmail.com</span>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span style={{ color: "var(--text-muted)" }}>
                    Club Rewards ledger:
                  </span>
                  <span
                    style={{ color: "var(--accent-gold)", fontWeight: "bold" }}
                  >
                    ✨ {userPoints} Total Points
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Live Table Bookings & Order Streams */}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "32px" }}
            >
              {/* Dynamic Seating Module */}
              <div className="account-card">
                <div className="account-card-header">
                  Active Lounge Reservations
                </div>
                <div style={{ padding: "24px" }}>
                  {sessionBookings.length === 0 ? (
                    <p
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "13px",
                        fontStyle: "italic",
                      }}
                    >
                      No active dining bookings mapped for this session. Use the
                      concierge button on home screen to verify table
                      allocation.
                    </p>
                  ) : (
                    sessionBookings.map((b, index) => (
                      <div
                        key={index}
                        style={{
                          border: "1px solid var(--border)",
                          background: "rgba(255,255,255,0.01)",
                          padding: "16px",
                          marginBottom: "12px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <div>
                          <span
                            style={{
                              fontSize: "11px",
                              color: "var(--accent-gold)",
                              fontWeight: "bold",
                              letterSpacing: "1px",
                              display: "block",
                            }}
                          >
                            {b.code}
                          </span>
                          <strong
                            style={{
                              display: "block",
                              fontSize: "15px",
                              marginTop: "4px",
                            }}
                          >
                            {b.guests} Loungers Table
                          </strong>
                          <span
                            style={{
                              color: "var(--text-muted)",
                              fontSize: "12px",
                            }}
                          >
                            {b.date} at {b.time}
                          </span>
                        </div>
                        <span
                          style={{
                            background: "rgba(0,200,100,0.1)",
                            color: "#00ff88",
                            fontSize: "11px",
                            padding: "4px 8px",
                            uppercase: "true",
                            fontWeight: "bold",
                          }}
                        >
                          VERIFIED SECURE
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Dynamic Order Stream Module */}
              <div className="account-card">
                <div className="account-card-header">
                  Session Order Manifest History
                </div>
                <div style={{ padding: "24px" }}>
                  {sessionOrders.length === 0 ? (
                    <p
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "13px",
                        fontStyle: "italic",
                      }}
                    >
                      No culinary receipts transmitted yet. Place gourmet items
                      into order cart to observe billing logs.
                    </p>
                  ) : (
                    sessionOrders.map((order, idx) => (
                      <div
                        key={idx}
                        style={{
                          borderBottom: "1px solid rgba(255,255,255,0.05)",
                          paddingBottom: "16px",
                          marginBottom: "16px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: "12px",
                            color: "var(--text-muted)",
                            marginBottom: "8px",
                          }}
                        >
                          <span>Receipt #{order.id}</span>
                          <span>{order.time}</span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "6px",
                          }}
                        >
                          {order.items.map((it, i) => (
                            <div
                              key={i}
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                fontSize: "14px",
                              }}
                            >
                              <span>
                                {it.name}{" "}
                                <small style={{ color: "var(--accent-gold)" }}>
                                  x{it.quantity}
                                </small>
                              </span>
                              <span>₹{it.price * it.quantity}</span>
                            </div>
                          ))}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginTop: "12px",
                            borderTop: "1px dashed rgba(255,255,255,0.1)",
                            paddingTop: "8px",
                            fontSize: "14px",
                            fontWeight: "bold",
                          }}
                        >
                          <span style={{ color: "var(--accent-gold)" }}>
                            Total Transmitted:
                          </span>
                          <span style={{ color: "var(--accent-gold)" }}>
                            ₹{order.cost}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Core Sliding Cart Drawer Overlay */}
      {isCartOpen && (
        <>
          <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />
          <div className="cart-drawer">
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid var(--border)",
                  paddingBottom: "16px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-serif)",
                    fontSize: "24px",
                  }}
                >
                  Your Selection
                </h3>
                <button
                  onClick={() => setIsCartOpen(false)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#fff",
                    fontSize: "20px",
                    cursor: "pointer",
                  }}
                >
                  ✕
                </button>
              </div>

              <div
                style={{
                  background: "rgba(229, 193, 88, 0.05)",
                  border: "1px dashed var(--accent-gold)",
                  padding: "12px",
                  marginTop: "16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "10px",
                      textTransform: "uppercase",
                      color: "var(--accent-gold)",
                      letterSpacing: "1px",
                      fontWeight: "bold",
                    }}
                  >
                    Club Elite Privileges
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                    Earn +{dynamicPointsEarned} points on this order
                  </div>
                </div>
                <span style={{ fontSize: "12px" }}>👑</span>
              </div>

              <div
                style={{
                  marginTop: "24px",
                  maxHeight: "50vh",
                  overflowY: "auto",
                }}
              >
                {cart.length === 0 ? (
                  <p
                    style={{
                      color: "var(--text-muted)",
                      textAlign: "center",
                      marginTop: "40px",
                    }}
                  >
                    Your luxury plate is empty.
                  </p>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div>
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: "500",
                            color: "var(--text-cream)",
                          }}
                        >
                          {item.name}
                        </div>
                        <div
                          style={{
                            color: "var(--accent-gold)",
                            fontSize: "12px",
                            marginTop: "4px",
                          }}
                        >
                          ₹{item.price * item.quantity}
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "center",
                        }}
                      >
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="tab-btn"
                          style={{ padding: "4px 10px" }}
                        >
                          -
                        </button>
                        <span
                          style={{
                            fontSize: "13px",
                            minWidth: "16px",
                            textAlign: "center",
                          }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="tab-btn"
                          style={{ padding: "4px 10px" }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            <div
              style={{
                borderTop: "1px solid var(--border)",
                paddingTop: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "20px",
                }}
              >
                <span style={{ color: "var(--text-muted)" }}>Subtotal:</span>
                <span
                  style={{
                    color: "var(--accent-gold)",
                    fontWeight: "700",
                    fontSize: "20px",
                    fontFamily: "var(--font-serif)",
                  }}
                >
                  ₹{totalPrice}
                </span>
              </div>
              <button
                className="btn-gold"
                style={{ width: "100%", padding: "16px" }}
                disabled={cart.length === 0}
                onClick={() => {
                  setUserPoints((prev) => prev + dynamicPointsEarned);

                  // Append new order log cleanly to single-visit simulation state
                  setSessionOrders((prev) => [
                    {
                      id: Math.floor(100000 + Math.random() * 900000),
                      items: [...cart],
                      cost: totalPrice,
                      time: new Date().toLocaleTimeString(),
                    },
                    ...prev,
                  ]);

                  alert(
                    `Order Transmitted Successfully! You gained ${dynamicPointsEarned} loyalty rewards.`
                  );
                  setCart([]);
                  setIsCartOpen(false);
                }}
              >
                Confirm Luxury Order
              </button>
            </div>
          </div>
        </>
      )}

      {/* 5. MULTI-STEP CONCIERGE RESERVATION SUITE (MODAL) */}
      {isReserveOpen && (
        <>
          <div
            className="cart-overlay"
            onClick={() => setIsReserveOpen(false)}
          />
          <div className="modal-center">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "24px",
                borderBottom: "1px solid var(--border)",
                paddingBottom: "16px",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "28px",
                  fontWeight: "400",
                  margin: 0,
                }}
              >
                Salon Reservation
              </h3>
              <button
                onClick={() => setIsReserveOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--text-muted)",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            {reserveStep === 1 ? (
              <form
                onSubmit={handleBookingSubmit}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      marginBottom: "8px",
                      letterSpacing: "1px",
                    }}
                  >
                    Select Seating Date
                  </label>
                  <input
                    type="date"
                    required
                    className="luxury-input"
                    value={bookingData.date}
                    min={new Date().toISOString().split("T")}
                    onChange={(e) =>
                      setBookingData({ ...bookingData, date: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      marginBottom: "8px",
                      letterSpacing: "1px",
                    }}
                  >
                    Preferred Seating Time
                  </label>
                  <select
                    className="luxury-input"
                    value={bookingData.time}
                    onChange={(e) =>
                      setBookingData({ ...bookingData, time: e.target.value })
                    }
                    required
                  >
                    <option value="">Choose Time Slot...</option>
                    <option value="12:30 PM">12:30 PM (Lunch Main)</option>
                    <option value="03:00 PM">
                      03:00 PM (High Tea Session)
                    </option>
                    <option value="07:30 PM">
                      07:30 PM (Royal Twilight Dinner)
                    </option>
                    <option value="09:45 PM">
                      09:45 PM (Midnight Candle Lounge)
                    </option>
                  </select>
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      marginBottom: "8px",
                      letterSpacing: "1px",
                    }}
                  >
                    Guest Count Invitation
                  </label>
                  <select
                    className="luxury-input"
                    value={bookingData.guests}
                    onChange={(e) =>
                      setBookingData({ ...bookingData, guests: e.target.value })
                    }
                  >
                    <option value="1">1 Lounger</option>
                    <option value="2">2 Loungers (Standard Coupe)</option>
                    <option value="4">4 Loungers (Imperial Salon)</option>
                    <option value="6">
                      6+ Sovereign Table (Requires call verification)
                    </option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="btn-gold"
                  style={{ marginTop: "12px" }}
                >
                  Verify Availability
                </button>
              </form>
            ) : (
              <div style={{ padding: "12px 0", textAlign: "center" }}>
                <span
                  style={{
                    fontSize: "48px",
                    display: "block",
                    marginBottom: "16px",
                  }}
                >
                  👑
                </span>
                <h4
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "24px",
                    marginBottom: "8px",
                    color: "var(--accent-gold)",
                  }}
                >
                  Table Locked Successfully
                </h4>
                <p
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "13px",
                    marginBottom: "20px",
                  }}
                >
                  We have secured an exquisite salon array for{" "}
                  <strong>{bookingData.guests} guests</strong> on{" "}
                  <strong>{bookingData.date}</strong> precisely at{" "}
                  <strong>{bookingData.time}</strong>.
                </p>

                <div
                  style={{
                    background: "rgba(229, 193, 88, 0.04)",
                    border: "1px solid rgba(229, 193, 88, 0.2)",
                    padding: "16px",
                    borderRadius: "4px",
                    marginBottom: "24px",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      fontSize: "10px",
                      color: "var(--text-muted)",
                      letterSpacing: "2px",
                      marginBottom: "6px",
                    }}
                  >
                    VERIFICATION PASS CODE
                  </span>
                  <strong
                    style={{
                      fontSize: "20px",
                      color: "var(--accent-gold)",
                      letterSpacing: "4px",
                    }}
                  >
                    {confirmationCode}
                  </strong>
                </div>

                <p
                  style={{
                    color: "rgba(255, 255, 255, 0.4)",
                    fontSize: "11px",
                    marginBottom: "24px",
                  }}
                >
                  Please screenshot or present this digital pass code to the
                  receptionist upon check-in.
                </p>
                <button
                  className="btn-outline"
                  style={{ margin: 0, width: "100%" }}
                  onClick={() => setIsReserveOpen(false)}
                >
                  Return to Lounge
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* 6. Clean Signature Credits Footer */}
      <footer className="veloura-footer">
        <div className="veloura-container footer-grid">
          <div>
            <div className="brand-title" style={{ fontSize: "18px" }}>
              VELOURA
            </div>
            <div className="brand-sub" style={{ fontSize: "8px" }}>
              Designed by Beatora Design
            </div>
            <p style={{ marginTop: "12px", lineHeight: "1.6" }}>
              Bespoke architecture intended to elevate everyday dining habits
              into a luxury event.
            </p>
          </div>
          <div>
            <div className="footer-heading">Operating Hours</div>
            <p>Mon - Fri: 12:00 PM - 11:30 PM</p>
            <p>Sat - Sun: 12:00 PM - 01:00 AM</p>
          </div>
          <div>
            <div className="footer-heading">Location</div>
            <p>📍 Luxury Promenade Corridor, Mumbai, MH</p>
            <p>📞 +91 9021268038</p>
          </div>
        </div>
        <div
          className="veloura-container"
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: "11px",
            color: "#555",
          }}
        >
          <span>© 2026 Veloura Café. All Rights Reserved.</span>
          <div style={{ textAlign: "right" }}>
            <span style={{ color: "var(--text-muted)" }}>Veloura Café</span>
            <br />
            <span style={{ fontSize: "9px" }}>Designed by Beatora Design</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
