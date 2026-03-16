import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiLock, FiMail, FiPhone, FiEye, FiEyeOff, FiX } from "react-icons/fi";

/* ── helpers ─────────────────────────────────────── */
const getUsers = () => JSON.parse(localStorage.getItem("aq_users") || "[]");
const saveUsers = (users) => localStorage.setItem("aq_users", JSON.stringify(users));
const setSession = (user) =>
  localStorage.setItem("aq_session", JSON.stringify(user));

/* ── overlay variants ─────────────────────────────── */
const overlayV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};
const modalV = {
  hidden: { opacity: 0, scale: 0.88, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 26 } },
  exit: { opacity: 0, scale: 0.88, y: 30, transition: { duration: 0.22 } },
};
const tabV = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.28 } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
};

/* ═══════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════ */
export default function AuthModal({ open, initialTab = "login", onClose, onSuccess }) {
  const [tab, setTab] = useState(initialTab);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  /* login form */
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [loginErr, setLoginErr] = useState("");

  /* register form */
  const [regData, setRegData] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [regErr, setRegErr] = useState("");

  /* ── tab switch resets ─── */
  const switchTab = (t) => {
    setTab(t);
    setLoginErr("");
    setRegErr("");
  };

  /* ── LOGIN ─── */
  const handleLogin = (e) => {
    e.preventDefault();
    setLoginErr("");
    const { email, password } = loginData;
    if (!email || !password) return setLoginErr("يرجى تعبئة جميع الحقول.");
    const users = getUsers();
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return setLoginErr("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
    setSession({ name: user.name, email: user.email, phone: user.phone });
    onSuccess({ name: user.name, email: user.email, phone: user.phone });
    onClose();
  };

  /* ── REGISTER ─── */
  const handleRegister = (e) => {
    e.preventDefault();
    setRegErr("");
    const { name, email, phone, password, confirm } = regData;
    if (!name || !email || !password || !confirm)
      return setRegErr("يرجى تعبئة جميع الحقول المطلوبة.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setRegErr("يرجى إدخال بريد إلكتروني صحيح.");
    if (password.length < 6)
      return setRegErr("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
    if (password !== confirm)
      return setRegErr("كلمتا المرور غير متطابقتين.");
    const users = getUsers();
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase()))
      return setRegErr("هذا البريد الإلكتروني مسجّل مسبقاً.");
    const newUser = { name, email, phone, password };
    saveUsers([...users, newUser]);
    setSession({ name, email, phone });
    onSuccess({ name, email, phone });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="auth-overlay"
          variants={overlayV}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div className="auth-modal" variants={modalV}>
            {/* Close */}
            <button className="auth-close" onClick={onClose} aria-label="إغلاق">
              <FiX size={20} />
            </button>

            {/* Logo / title */}
            <div className="auth-header">
              <div className="auth-logo-ring">
                <FiUser size={26} color="#ff7f3e" />
              </div>
              <h2 className="auth-title">
                {tab === "login" ? "مرحباً بعودتك" : "إنشاء حساب جديد"}
              </h2>
              <p className="auth-subtitle">
                {tab === "login"
                  ? "سجّل دخولك للاستمتاع بأفضل تجارب السفر"
                  : "انضم إلى آلاف المسافرين معنا"}
              </p>
            </div>

            {/* Tab switcher */}
            <div className="auth-tabs">
              <button
                className={`auth-tab ${tab === "login" ? "active" : ""}`}
                onClick={() => switchTab("login")}
              >
                تسجيل الدخول
              </button>
              <button
                className={`auth-tab ${tab === "register" ? "active" : ""}`}
                onClick={() => switchTab("register")}
              >
                إنشاء حساب
              </button>
              <span className={`auth-tab-indicator ${tab === "register" ? "right" : "left"}`} />
            </div>

            {/* Forms */}
            <AnimatePresence mode="wait">
              {tab === "login" ? (
                <motion.form
                  key="login"
                  className="auth-form"
                  variants={tabV}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onSubmit={handleLogin}
                  noValidate
                >
                  <div className="auth-field">
                    <FiMail className="auth-field-icon" />
                    <input
                      type="email"
                      placeholder="البريد الإلكتروني"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      autoComplete="email"
                    />
                  </div>

                  <div className="auth-field">
                    <FiLock className="auth-field-icon" />
                    <input
                      type={showPass ? "text" : "password"}
                      placeholder="كلمة المرور"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="auth-eye"
                      onClick={() => setShowPass(!showPass)}
                    >
                      {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>

                  {loginErr && <p className="auth-error">{loginErr}</p>}

                  <button type="submit" className="auth-submit">
                    تسجيل الدخول
                  </button>

                  <p className="auth-switch">
                    ليس لديك حساب؟{" "}
                    <button type="button" onClick={() => switchTab("register")}>
                      أنشئ حساباً الآن
                    </button>
                  </p>
                </motion.form>
              ) : (
                <motion.form
                  key="register"
                  className="auth-form"
                  variants={tabV}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onSubmit={handleRegister}
                  noValidate
                >
                  <div className="auth-field">
                    <FiUser className="auth-field-icon" />
                    <input
                      type="text"
                      placeholder="الاسم الكامل *"
                      value={regData.name}
                      onChange={(e) => setRegData({ ...regData, name: e.target.value })}
                    />
                  </div>

                  <div className="auth-field">
                    <FiMail className="auth-field-icon" />
                    <input
                      type="email"
                      placeholder="البريد الإلكتروني *"
                      value={regData.email}
                      onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                      autoComplete="email"
                    />
                  </div>

                  <div className="auth-field">
                    <FiPhone className="auth-field-icon" />
                    <input
                      type="tel"
                      placeholder="رقم الهاتف (اختياري)"
                      value={regData.phone}
                      onChange={(e) => setRegData({ ...regData, phone: e.target.value })}
                    />
                  </div>

                  <div className="auth-field">
                    <FiLock className="auth-field-icon" />
                    <input
                      type={showPass ? "text" : "password"}
                      placeholder="كلمة المرور *"
                      value={regData.password}
                      onChange={(e) => setRegData({ ...regData, password: e.target.value })}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="auth-eye"
                      onClick={() => setShowPass(!showPass)}
                    >
                      {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>

                  <div className="auth-field">
                    <FiLock className="auth-field-icon" />
                    <input
                      type={showConfirm ? "text" : "password"}
                      placeholder="تأكيد كلمة المرور *"
                      value={regData.confirm}
                      onChange={(e) => setRegData({ ...regData, confirm: e.target.value })}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="auth-eye"
                      onClick={() => setShowConfirm(!showConfirm)}
                    >
                      {showConfirm ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>

                  {regErr && <p className="auth-error">{regErr}</p>}

                  <button type="submit" className="auth-submit">
                    إنشاء الحساب
                  </button>

                  <p className="auth-switch">
                    لديك حساب بالفعل؟{" "}
                    <button type="button" onClick={() => switchTab("login")}>
                      سجّل دخولك
                    </button>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
