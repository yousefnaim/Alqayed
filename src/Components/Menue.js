import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@mui/material/Button";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import "../App.css";

const navLinks = [
  { href: "#home", label: "الرئيسية" },
  { href: "#tourism-container", label: "البرامج السياحية" },
  { href: "#treps", label: "الجولات السياحية" },
  { href: "#trend", label: "التأشيرات السياحية" },
  { href: "#contact", label: "من نحن" },
  { href: "#reals", label: "المدونة" },
  { href: "#contact", label: "تسجيل الدخول" },
  { href: "#contact", label: "إنشاء حساب" },
];

export default function BasicMenu() {
  const [open, setOpen] = React.useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);

  return (
    <div className="menue" style={{ direction: "rtl" }}>
      {/* Toggle Button */}
      <Button
        onClick={toggleMenu}
        style={{
          minWidth: "auto",
          padding: "8px",
          color: "#111827",
          borderRadius: "12px",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <CloseIcon />
            </motion.span>
          ) : (
            <motion.span
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MenuIcon />
            </motion.span>
          )}
        </AnimatePresence>
      </Button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              position: "absolute",
              top: "70px",
              right: "16px",
              background: "rgba(255,255,255,0.97)",
              backdropFilter: "blur(16px)",
              borderRadius: "20px",
              boxShadow: "0 8px 40px rgba(0,0,0,0.14)",
              border: "1px solid rgba(0,0,0,0.08)",
              zIndex: 9999,
              minWidth: "220px",
              overflow: "hidden",
              padding: "8px 0",
            }}
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                onClick={closeMenu}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.25 }}
                style={{
                  display: "block",
                  padding: "12px 24px",
                  fontFamily: "Cairo, sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#111827",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                  borderBottom: index < navLinks.length - 1 ? "1px solid rgba(0,0,0,0.05)" : "none",
                }}
                whileHover={{
                  backgroundColor: "rgba(255,127,62,0.08)",
                  color: "#ff7f3e",
                  paddingRight: "30px",
                }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
