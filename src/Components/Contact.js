import "../App.css";
import { motion } from "framer-motion";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { useState } from "react";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CallIcon from "@mui/icons-material/Call";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import FavoriteIcon from "@mui/icons-material/Favorite";
import logo from "../images/logo1.svg";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FiTwitter } from "react-icons/fi";
import {
  fadeUp,
  staggerContainer,
  staggerChild,
  viewportOptions,
} from "../utils/animations";

const footerLinks = [
  {
    title: "الشركة",
    links: [
      { label: "من نحن", href: "#" },
      { label: "خدماتنا", href: "#" },
      { label: "العروض والبرامج", href: "#" },
      { label: "تواصل معنا", href: "#contact" },
      { label: "وظائف", href: "#" },
    ],
  },
  {
    title: "خدماتنا",
    links: [
      { label: "حجوزات الطيران", href: "#" },
      { label: "حجوزات الفنادق", href: "#" },
      { label: "الجولات السياحية", href: "#" },
      { label: "التأشيرات السياحية", href: "#" },
      { label: "برامج الحج والعمرة", href: "#" },
    ],
  },
  {
    title: "الدعم",
    links: [
      { label: "الأسئلة الشائعة", href: "#" },
      { label: "سياسة الإلغاء", href: "#" },
      { label: "مركز المساعدة", href: "#" },
      { label: "شروط الاستخدام", href: "#" },
      { label: "سياسة الخصوصية", href: "#" },
    ],
  },
  {
    title: "الموارد",
    links: [
      { label: "المدونة", href: "#" },
      { label: "نصائح السفر", href: "#" },
      { label: "الأخبار والتحديثات", href: "#" },
      { label: "صور وفيديوهات", href: "#" },
      { label: "تحميل الكتيبات", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: FaFacebookF,  label: "Facebook",  href: "#" },
  { icon: FaInstagram,  label: "Instagram", href: "#" },
  { icon: FiTwitter,    label: "Twitter",   href: "#" },
  { icon: FaWhatsapp,   label: "WhatsApp",  href: "#" },
  { icon: FaYoutube,    label: "YouTube",   href: "#" },
];

export default function Contact() {
  const [inputEmail, setInputEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (inputEmail.trim()) {
      setSubscribed(true);
      setInputEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="footer-section" id="contact" style={{ direction: "rtl" }}>

      {/* ── Newsletter Strip ── */}
      <motion.div
        className="footer-newsletter"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
        variants={staggerContainer}
      >
        <div className="footer-newsletter-inner">
          <motion.div className="footer-nl-text" variants={fadeUp}>
            <span className="footer-nl-eyebrow">
              <EmailOutlinedIcon style={{ fontSize: "16px", verticalAlign: "middle", marginLeft: "5px" }} />
              النشرة البريدية
            </span>
            <h2>اشترك واحصل على أفضل العروض</h2>
            <p>آخر العروض السياحية والرحلات المميزة مباشرة إلى بريدك</p>
          </motion.div>
          <motion.div className="footer-nl-form" variants={fadeUp}>
            <div className="footer-nl-input-wrap">
              <EmailOutlinedIcon className="footer-nl-icon" />
              <input
                type="email"
                value={inputEmail}
                onChange={(e) => setInputEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                placeholder="أدخل بريدك الإلكتروني..."
                className="footer-nl-input"
              />
              <motion.button
                className="footer-nl-btn"
                onClick={handleSubscribe}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                {subscribed ? "✅ تم!" : "اشترك"}
              </motion.button>
            </div>
            <p className="footer-nl-note">
              <LockOutlinedIcon style={{ fontSize: "14px", verticalAlign: "middle", marginLeft: "4px" }} />
              لن نرسل لك أي بريد مزعج. وعد!
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Main Footer Body ── */}
      <div className="footer-body">
        <div className="container">
          <motion.div
            className="footer-columns"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={staggerContainer}
          >

            {/* Brand Column */}
            <motion.div className="footer-brand-col" variants={staggerChild}>
              <img src={logo} alt="القائد للسفر والسياحة" className="footer-logo" />
              <p className="footer-tagline">
                وجهتك الأولى للسفر والسياحة في العالم العربي منذ 2010
              </p>

              <div className="footer-contact-list">
                <div className="footer-contact-item">
                  <EmailOutlinedIcon />
                  <span>hello@alqaed.com</span>
                </div>
                <div className="footer-contact-item">
                  <CallIcon />
                  <span dir="ltr">+971 58 227 5000</span>
                </div>
                <div className="footer-contact-item">
                  <LocationOnOutlinedIcon />
                  <span>دبي، الإمارات العربية المتحدة</span>
                </div>
                <div className="footer-contact-item">
                  <AccessTimeIcon />
                  <span>الاثنين – السبت: 9 ص – 6 م</span>
                </div>
              </div>

              {/* Social */}
              <div className="footer-social-row">
                {socialLinks.map((s) => {
                  const SocialIcon = s.icon;
                  return (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="footer-social-icon"
                      whileHover={{ y: -4, scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      title={s.label}
                    >
                      <SocialIcon />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Links Columns */}
            {footerLinks.map((col) => (
              <motion.div key={col.title} className="footer-link-col" variants={staggerChild}>
                <h4 className="footer-col-title">{col.title}</h4>
                <ul className="footer-link-list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <motion.a
                        href={link.href}
                        className="footer-link-item"
                        whileHover={{ x: -5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <span className="footer-link-arrow">›</span>
                        {link.label}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

          </motion.div>
        </div>
      </div>

      {/* ── Footer Bottom Bar ── */}
      <motion.div
        className="footer-bottom-bar"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
        variants={fadeUp}
      >
        <div className="container footer-bottom-inner">
          <p>© 2025 القائد للسفر والسياحة. جميع الحقوق محفوظة.</p>
          <div className="footer-bottom-badges">
            <span className="footer-badge">
              <LockOutlinedIcon style={{ fontSize: "13px", verticalAlign: "middle", marginLeft: "4px" }} />
              SSL آمن
            </span>
            <span className="footer-badge">
              <CreditCardOutlinedIcon style={{ fontSize: "13px", verticalAlign: "middle", marginLeft: "4px" }} />
              دفع آمن
            </span>
            <span className="footer-badge">
              <PublicOutlinedIcon style={{ fontSize: "13px", verticalAlign: "middle", marginLeft: "4px" }} />
              خدمة 24/7
            </span>
          </div>
          <p className="footer-made-with">
            مصنوع بـ
            <FavoriteIcon style={{ fontSize: "14px", color: "#f43f5e", verticalAlign: "middle", margin: "0 3px" }} />
            للمسافرين العرب
          </p>
        </div>
      </motion.div>

    </footer>
  );
}
