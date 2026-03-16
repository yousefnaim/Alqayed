import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../App.css";
import logo from "../images/logo-landding.svg";
import Menu from "../Components/Menue";
import AuthModal from "../Components/AuthModal";
import { slideDown, staggerContainer, staggerChild } from "../utils/animations";
import { FiLogOut, FiChevronDown, FiCheck } from "react-icons/fi";

/* ══════════════════════════════════════════
   قائمة العملات
══════════════════════════════════════════ */
const CURRENCIES = [
  { code: "AED", label: "درهم إماراتي",   flag: "🇦🇪", symbol: "د.إ" },
  { code: "SAR", label: "ريال سعودي",     flag: "🇸🇦", symbol: "ر.س" },
  { code: "USD", label: "دولار أمريكي",   flag: "🇺🇸", symbol: "$"   },
  { code: "EUR", label: "يورو",           flag: "🇪🇺", symbol: "€"   },
  { code: "GBP", label: "جنيه إسترليني", flag: "🇬🇧", symbol: "£"   },
  { code: "KWD", label: "دينار كويتي",   flag: "🇰🇼", symbol: "د.ك" },
  { code: "QAR", label: "ريال قطري",     flag: "🇶🇦", symbol: "ر.ق" },
  { code: "JOD", label: "دينار أردني",   flag: "🇯🇴", symbol: "د.أ" },
  { code: "EGP", label: "جنيه مصري",     flag: "🇪🇬", symbol: "ج.م" },
  { code: "TRY", label: "ليرة تركية",    flag: "🇹🇷", symbol: "₺"   },
];

/* ══════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════ */
export default function Navbar() {
  /* ── Auth state ─── */
  const [authOpen, setAuthOpen]   = useState(false);
  const [authTab,  setAuthTab]    = useState("login");
  const [user,     setUser]       = useState(null);

  /* ── User dropdown ─── */
  const [dropOpen, setDropOpen]   = useState(false);
  const [dropPos,  setDropPos]    = useState({ top: 0, left: 0 });
  const userBtnRef                = useRef(null);

  /* ── Currency dropdown ─── */
  const [currOpen, setCurrOpen]   = useState(false);
  const [currPos,  setCurrPos]    = useState({ top: 0, left: 0 });
  const [currency, setCurrency]   = useState(
    () => CURRENCIES.find(c => c.code === localStorage.getItem("aq_currency")) || CURRENCIES[0]
  );
  const currBtnRef                = useRef(null);

  /* ── Load session ─── */
  useEffect(() => {
    const session = localStorage.getItem("aq_session");
    if (session) {
      try { setUser(JSON.parse(session)); } catch (_) {}
    }
  }, []);

  /* ── Auth helpers ─── */
  const openLogin    = () => { setAuthTab("login");    setAuthOpen(true); };
  const openRegister = () => { setAuthTab("register"); setAuthOpen(true); };
  const handleAuthSuccess = (u) => setUser(u);
  const handleLogout = () => {
    localStorage.removeItem("aq_session");
    setUser(null);
    setDropOpen(false);
  };

  /* ── User dropdown toggle ─── */
  const toggleDrop = (e) => {
    e.stopPropagation();
    setCurrOpen(false);
    if (!dropOpen && userBtnRef.current) {
      const r = userBtnRef.current.getBoundingClientRect();
      setDropPos({ top: r.bottom + 8, left: r.left });
    }
    setDropOpen(v => !v);
  };

  /* ── Currency dropdown toggle ─── */
  const toggleCurr = (e) => {
    e.stopPropagation();
    setDropOpen(false);
    if (!currOpen && currBtnRef.current) {
      const r = currBtnRef.current.getBoundingClientRect();
      // الـ dropdown أعرض من الزر، نضبّطه من اليسار
      setCurrPos({ top: r.bottom + 8, left: r.left });
    }
    setCurrOpen(v => !v);
  };

  const selectCurrency = (c) => {
    setCurrency(c);
    localStorage.setItem("aq_currency", c.code);
    setCurrOpen(false);
  };

  /* ── Close both dropdowns on outside click ─── */
  useEffect(() => {
    if (!dropOpen && !currOpen) return;
    const close = () => { setDropOpen(false); setCurrOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [dropOpen, currOpen]);

  const initials = user?.name ? user.name.trim()[0].toUpperCase() : "؟";

  return (
    <>
      <motion.div
        className="Navbar"
        style={{ direction: "rtl" }}
        initial="hidden"
        animate="visible"
        variants={slideDown}
      >
        <div className="bar">

          {/* Logo */}
          <motion.img
            src={logo}
            alt="Al Qayed Logo"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ cursor: "pointer" }}
          />

          {/* Middle Nav Links */}
          <motion.div
            className="mid-navbar"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {[
              { href: "#home",             label: "الرئيسية"           },
              { href: "#tourism-container",label: "البرامج السياحية"   },
              { href: "#treps",            label: "الجولات السياحية"   },
              { href: "#trend",            label: "التأشيرات السياحية" },
              { href: "#contact",          label: "من نحن"             },
              { href: "#reals",            label: "المدونة"            },
            ].map(item => (
              <motion.div key={item.href} variants={staggerChild}>
                <a href={item.href}>{item.label}</a>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Section */}
          <motion.div
            className="left-navbar"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >

            {/* ── Currency Selector ── */}
            <div
              className={`curr-btn ${currOpen ? "open" : ""}`}
              ref={currBtnRef}
              onMouseDown={toggleCurr}
            >
              <span className="curr-flag">{currency.flag}</span>
              <span className="curr-code">{currency.symbol}</span>
              <FiChevronDown
                size={13}
                className="curr-chevron"
                style={{ transform: currOpen ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </div>

            {/* ── Auth Buttons / User ── */}
            {user ? (
              <div className="nav-user-wrap">
                <div className="nav-user-btn" ref={userBtnRef} onMouseDown={toggleDrop}>
                  <div className="nav-avatar">{initials}</div>
                  <span className="nav-username">{user.name.split(" ")[0]}</span>
                  <FiChevronDown
                    size={13}
                    style={{
                      color: "var(--primary-dark)",
                      transition: "transform .25s",
                      transform: dropOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  />
                </div>
              </div>
            ) : (
              <>
                <button className="button1-navbar" onClick={openLogin}>
                  تسجيل الدخول
                </button>
                <button className="button2-navbar" onClick={openRegister}>
                  إنشاء حساب
                </button>
              </>
            )}
          </motion.div>

          {/* Mobile Menu */}
          <Menu />
        </div>
      </motion.div>

      {/* ── Auth Modal ── */}
      <AuthModal
        open={authOpen}
        initialTab={authTab}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      {/* ── Currency Dropdown (fixed, outside DOM flow) ── */}
      <AnimatePresence>
        {currOpen && (
          <motion.div
            className="curr-dropdown"
            style={{ top: currPos.top, left: currPos.left }}
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit   ={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            onMouseDown={e => e.stopPropagation()}
          >
            <p className="curr-drop-title">اختر العملة</p>
            {CURRENCIES.map(c => (
              <button
                key={c.code}
                className={`curr-drop-item ${c.code === currency.code ? "active" : ""}`}
                onClick={() => selectCurrency(c)}
              >
                <span className="curr-drop-flag">{c.flag}</span>
                <span className="curr-drop-info">
                  <span className="curr-drop-label">{c.label}</span>
                  <span className="curr-drop-code">{c.code} · {c.symbol}</span>
                </span>
                {c.code === currency.code && (
                  <FiCheck size={14} className="curr-drop-check" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── User Dropdown (fixed, outside DOM flow) ── */}
      <AnimatePresence>
        {dropOpen && user && (
          <motion.div
            className="nav-dropdown"
            style={{ top: dropPos.top, left: dropPos.left }}
            initial={{ opacity: 0, y: -6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit   ={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            onMouseDown={e => e.stopPropagation()}
          >
            <div className="nav-drop-info">
              <div className="nav-drop-avatar">{initials}</div>
              <div className="nav-drop-text">
                <p className="nav-drop-name">{user.name}</p>
                <p className="nav-drop-email">{user.email}</p>
              </div>
            </div>
            <button className="nav-drop-item" onClick={handleLogout}>
              <FiLogOut size={15} />
              <span>تسجيل الخروج</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
