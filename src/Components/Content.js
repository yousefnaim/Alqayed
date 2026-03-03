import { motion } from "framer-motion";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import StarIcon from "@mui/icons-material/Star";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import VerifiedIcon from "@mui/icons-material/Verified";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import "../App.css";

import bg4 from "../images/background4.svg";
import bg5 from "../images/background5.svg";

import { viewportOptions } from "../utils/animations";

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Content() {
  return (
    <div
      className="content"
      id="content"
      style={{ direction: "rtl", padding: "80px 0" }}
    >
      <div className="container">

        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOptions}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "36px", textAlign: "right" }}
        >
          <span style={{
            background: "rgba(255,127,62,0.12)",
            color: "#ff7f3e",
            padding: "6px 16px",
            borderRadius: "20px",
            fontSize: "13px",
            fontFamily: "Cairo, sans-serif",
            fontWeight: 700,
            letterSpacing: "0.5px",
          }}>
            <FlightTakeoffIcon style={{ fontSize: "15px", verticalAlign: "middle", marginLeft: "5px" }} />
            لماذا القائد؟
          </span>
          <h2 style={{
            fontFamily: "Cairo, sans-serif",
            fontSize: "38px",
            fontWeight: 800,
            color: "#111827",
            marginTop: "12px",
            marginBottom: "8px",
          }}>
            كل ما تحتاجه لرحلة <span style={{ color: "#ff7f3e" }}>مثالية</span>
          </h2>
          <p style={{
            fontFamily: "Tajawal, sans-serif",
            color: "#6b7280",
            fontSize: "16px",
            maxWidth: "500px",
          }}>
            من الحجز حتى العودة، نحن معك في كل خطوة
          </p>
        </motion.div>

        {/* ─── Bento Grid ─── */}
        <div className="bento-grid">

          {/* Card 1 – Promo (tall, left) */}
          <motion.div
            className="bento-card bento-promo"
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={cardVariant}
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.3 }}
          >
            {/* Decorative circles */}
            <div className="bento-circle bento-circle-1" />
            <div className="bento-circle bento-circle-2" />

            <FlightTakeoffIcon style={{ fontSize: "44px", color: "rgba(255,255,255,0.9)", marginBottom: "20px" }} />
            <h2 style={{
              fontFamily: "Cairo, sans-serif",
              color: "white",
              fontSize: "28px",
              fontWeight: 800,
              lineHeight: 1.35,
              marginBottom: "14px",
              position: "relative",
              zIndex: 1,
            }}>
              خطط رحلتك المثالية معنا الآن
            </h2>
            <p style={{
              fontFamily: "Tajawal, sans-serif",
              color: "rgba(255,255,255,0.85)",
              fontSize: "15px",
              lineHeight: 1.7,
              marginBottom: "28px",
              position: "relative",
              zIndex: 1,
            }}>
              أسعار خاصة وباقات لا تُفوَت تشمل الطيران والفنادق والجولات السياحية.
            </p>

            {/* Stats row */}
            <div style={{ display: "flex", gap: "20px", marginBottom: "28px", position: "relative", zIndex: 1 }}>
              {[
                { val: "+5K", label: "عميل سعيد" },
                { val: "50+", label: "وجهة" },
                { val: "98%", label: "رضا العملاء" },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "Cairo, sans-serif", fontWeight: 800, fontSize: "22px", color: "white" }}>{s.val}</div>
                  <div style={{ fontFamily: "Tajawal, sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.75)" }}>{s.label}</div>
                </div>
              ))}
            </div>

            <motion.button
              className="bento-promo-btn"
              whileHover={{ scale: 1.04, backgroundColor: "#fff", color: "#ff7f3e" }}
              whileTap={{ scale: 0.97 }}
            >
              احصل على عرض مخصص
              <ArrowForwardIcon style={{ fontSize: "18px", marginRight: "6px" }} />
            </motion.button>
          </motion.div>

          {/* Card 2 – Summer Offers (image) */}
          <motion.div
            className="bento-card bento-img-card bento-summer"
            style={{ backgroundImage: `url(${bg4})` }}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={cardVariant}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.35 }}
          >
            <div className="bento-img-overlay" />
            <div className="bento-img-content">
              <span className="bento-badge">
                <LocalFireDepartmentIcon style={{ fontSize: "14px", verticalAlign: "middle", marginLeft: "4px" }} />
                أكثر الأماكن طلباً
              </span>
              <h3 style={{ fontFamily: "Cairo, sans-serif", color: "white", fontSize: "22px", fontWeight: 700, margin: "10px 0 6px" }}>عروض الصيف</h3>
              <p style={{ fontFamily: "Tajawal, sans-serif", color: "rgba(255,255,255,0.85)", fontSize: "13px", marginBottom: "14px" }}>
                وجهات صيفية مميزة بأسعار وخدمات متكاملة
              </p>
              <motion.button className="bento-img-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                احجز الآن
              </motion.button>
            </div>
          </motion.div>

          {/* Card 3 – Customer Experiences */}
          <motion.div
            className="bento-card bento-white-card bento-exp"
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={cardVariant}
            whileHover={{ y: -5, boxShadow: "0 20px 50px rgba(0,0,0,0.1)" }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #ff7f3e, #ff5f1f)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                <PeopleAltIcon style={{ color: "white", fontSize: "24px" }} />
              </div>
              <div>
                <h3 style={{ fontFamily: "Cairo, sans-serif", fontSize: "17px", fontWeight: 700, color: "#111827", marginBottom: "6px" }}>
                  تجارب عملائنا
                </h3>
                <p style={{ fontFamily: "Tajawal, sans-serif", fontSize: "13px", color: "#6b7280", lineHeight: 1.65 }}>
                  انضم إلى آلاف المسافرين الذين وثقوا رحلاتهم معنا.
                </p>
              </div>
            </div>

            {/* Star Rating */}
            <div style={{ marginTop: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ display: "flex" }}>
                {[1,2,3,4,5].map(i => (
                  <StarIcon key={i} style={{ color: "#fbbf24", fontSize: "18px" }} />
                ))}
              </div>
              <span style={{ fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: "15px", color: "#111827" }}>5.0</span>
              <span style={{ fontFamily: "Tajawal, sans-serif", fontSize: "13px", color: "#9ca3af" }}>(+2,400 تقييم)</span>
            </div>

            {/* Avatars row */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "16px" }}>
              <div style={{ display: "flex" }}>
                {["#ff7f3e","#3b82f6","#10b981","#8b5cf6"].map((c, i) => (
                  <div key={i} style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: c,
                    border: "2px solid white",
                    marginLeft: i > 0 ? "-10px" : "0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    color: "white",
                    fontWeight: 700,
                  }}>
                    {["أ","م","س","ي"][i]}
                  </div>
                ))}
              </div>
              <span style={{ fontFamily: "Tajawal, sans-serif", fontSize: "13px", color: "#6b7280" }}>وأكثر من 5000 عميل</span>
            </div>
          </motion.div>

          {/* Card 4 – Travel Tip */}
          <motion.div
            className="bento-card bento-white-card bento-tip"
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={cardVariant}
            whileHover={{ y: -5, boxShadow: "0 20px 50px rgba(0,0,0,0.1)" }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                <LightbulbIcon style={{ color: "white", fontSize: "24px" }} />
              </div>
              <div>
                <h3 style={{ fontFamily: "Cairo, sans-serif", fontSize: "17px", fontWeight: 700, color: "#111827", marginBottom: "6px" }}>
                  معلومة سفر
                </h3>
                <p style={{ fontFamily: "Tajawal, sans-serif", fontSize: "13px", color: "#6b7280", lineHeight: 1.65 }}>
                  نصائح وحقائق تساعدك على التخطيط بشكل أفضل لرحلاتك.
                </p>
              </div>
            </div>

            {/* Tip chips */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "16px" }}>
              {["تأشيرات سريعة", "أفضل الأسعار", "إقامة مريحة", "رحلات آمنة"].map((tag, i) => (
                <span key={i} style={{
                  background: i === 0 ? "rgba(59,130,246,0.1)" : "#f3f4f6",
                  color: i === 0 ? "#3b82f6" : "#374151",
                  padding: "5px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontFamily: "Cairo, sans-serif",
                  fontWeight: 600,
                  border: i === 0 ? "1px solid rgba(59,130,246,0.2)" : "1px solid transparent",
                }}>
                  {tag}
                </span>
              ))}
            </div>

            <motion.button
              style={{
                marginTop: "18px",
                background: "none",
                border: "1.5px solid #e5e7eb",
                borderRadius: "22px",
                padding: "8px 20px",
                fontFamily: "Cairo, sans-serif",
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
                color: "#374151",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
              whileHover={{ borderColor: "#3b82f6", color: "#3b82f6", scale: 1.03 }}
            >
              اكتشف الآن <TrendingUpIcon style={{ fontSize: "16px" }} />
            </motion.button>
          </motion.div>

          {/* Card 5 – Full Services (image, wide) */}
          <motion.div
            className="bento-card bento-img-card bento-wide"
            style={{ backgroundImage: `url(${bg5})` }}
            custom={4}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={cardVariant}
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.35 }}
          >
            <div className="bento-img-overlay bento-img-overlay-side" />
            <div className="bento-img-content bento-img-content-wide">
              <span className="bento-badge" style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
                <VerifiedIcon style={{ fontSize: "14px", verticalAlign: "middle", marginLeft: "4px" }} />
                موثوق من آلاف العملاء
              </span>
              <h3 style={{ fontFamily: "Cairo, sans-serif", color: "white", fontSize: "26px", fontWeight: 800, margin: "12px 0 8px", maxWidth: "360px" }}>
                خدمات متكاملة في مكان واحد
              </h3>
              <p style={{ fontFamily: "Tajawal, sans-serif", color: "rgba(255,255,255,0.85)", fontSize: "14px", marginBottom: "20px", maxWidth: "360px" }}>
                طيران، فنادق، ورحلات خاصة… كل ما تحتاجه لرحلة مريحة ولا تُنسى.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {["🛫 حجز طيران", "🏨 فنادق", "🚐 نقل خاص", "📋 تأشيرات"].map((s, i) => (
                  <span key={i} style={{
                    background: "rgba(255,255,255,0.18)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    color: "white",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    fontFamily: "Cairo, sans-serif",
                    fontWeight: 600,
                  }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
