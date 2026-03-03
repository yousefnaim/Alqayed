import "../App.css";
import { motion } from "framer-motion";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import HotelIcon from "@mui/icons-material/Hotel";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import ScienceIcon from "@mui/icons-material/Science";
import FlightIcon from "@mui/icons-material/Flight";
import { DatePicker, Input, Form } from "antd";
import GroupsIcon from "@mui/icons-material/Groups";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";
import { FaMapMarkerAlt, FaStar, FaUsers, FaAward } from "react-icons/fa";
import { MdExplore } from "react-icons/md";

export default function Landding() {
  const [activeTab, setActiveTab] = useState("flight");
  const [form] = Form.useForm();

  const stats = [
    { value: "15K+", label: "عميل سعيد", icon: <FaUsers /> },
    { value: "50+", label: "وجهة سياحية", icon: <FaMapMarkerAlt /> },
    { value: "12+", label: "سنة خبرة", icon: <FaAward /> },
    { value: "4.9", label: "تقييم العملاء", icon: <FaStar /> },
  ];

  const tabs = [
    { key: "flight", icon: <FlightTakeoffIcon sx={{ fontSize: 16 }} />, label: "طيران" },
    { key: "hotel", icon: <HotelIcon sx={{ fontSize: 16 }} />, label: "فنادق" },
    { key: "car", icon: <DirectionsCarIcon sx={{ fontSize: 16 }} />, label: "تنقلات" },
    { key: "experiences", icon: <ScienceIcon sx={{ fontSize: 16 }} />, label: "تجارب" },
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.16, delayChildren: 0.4 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section id="home" className="hero-v2" style={{ direction: "rtl" }}>

      {/* ── Ken Burns Background ── */}
      <motion.div
        className="hero-v2__bg"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, ease: "easeOut" }}
      />
      <div className="hero-v2__overlay" />

      {/* ── Centered Content + Stats ── */}
      <div className="hero-v2__inner">

        {/* Content block */}
        <motion.div
          className="hero-v2__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Trust badge */}
          <motion.div className="hero-v2__badge" variants={itemVariants}>
            <MdExplore size={15} />
            <span>وكالة سفر موثوقة منذ 2010</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 className="hero-v2__title" variants={itemVariants}>
            اكتشف العالم<br />
            <span className="hero-v2__accent">بلا حدود</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p className="hero-v2__subtitle" variants={itemVariants}>
            نوفر لك حجوزات الطيران والفنادق والباقات السياحية بأفضل الأسعار،
            مع خدمة موثوقة تجعل سفرك أسهل وأمتع.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div className="hero-v2__ctas" variants={itemVariants}>
            <button className="hero-v2__btn-primary">
              <FlightTakeoffIcon sx={{ fontSize: 18 }} />
              احجز رحلتك الآن
            </button>
            <button className="hero-v2__btn-outline">
              تصفح الوجهات
            </button>
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="hero-v2__stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          {stats.map((s, i) => (
            <div key={i} className="hero-v2__stat">
              <span className="hero-v2__stat-icon">{s.icon}</span>
              <strong className="hero-v2__stat-val">{s.value}</strong>
              <span className="hero-v2__stat-lbl">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Glassmorphism Search Bar ── */}
      <motion.div
        className="hero-v2__search-wrap"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="hero-v2__search-box">

          {/* Tab filters */}
          <div className="hero-v2__search-tabs">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                className={`hero-v2__search-tab${activeTab === t.key ? " active" : ""}`}
                onClick={() => setActiveTab(t.key)}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          {/* Inputs row */}
          <Form form={form} autoComplete="off">
            <div className="hero-v2__search-row">
              <Form.Item name="from" style={{ margin: 0, flex: 1 }}>
                <Input
                  className="hero-v2__input"
                  placeholder="من أين؟"
                  prefix={<FlightIcon style={{ color: "#ff7f3e", fontSize: 18 }} />}
                />
              </Form.Item>
              <span className="hero-v2__sep" />
              <Form.Item name="to" style={{ margin: 0, flex: 1 }}>
                <Input
                  className="hero-v2__input"
                  placeholder="إلى أين؟"
                  prefix={<FlightIcon style={{ color: "#ff7f3e", fontSize: 18 }} />}
                />
              </Form.Item>
              <span className="hero-v2__sep" />
              <Form.Item name="fromDate" style={{ margin: 0, flex: 1 }}>
                <DatePicker
                  className="hero-v2__input"
                  placeholder="تاريخ المغادرة"
                  style={{ width: "100%" }}
                />
              </Form.Item>
              <span className="hero-v2__sep" />
              <Form.Item name="toDate" style={{ margin: 0, flex: 1 }}>
                <DatePicker
                  className="hero-v2__input"
                  placeholder="تاريخ العودة"
                  style={{ width: "100%" }}
                />
              </Form.Item>
              <span className="hero-v2__sep" />
              <Form.Item name="travelers" style={{ margin: 0, flex: 1 }}>
                <Input
                  className="hero-v2__input"
                  placeholder="المسافرون"
                  prefix={<GroupsIcon style={{ color: "#ff7f3e", fontSize: 18 }} />}
                />
              </Form.Item>
              <Form.Item style={{ margin: 0 }}>
                <button type="submit" className="hero-v2__search-btn">
                  <SearchIcon sx={{ fontSize: 20 }} />
                  <span>بحث</span>
                </button>
              </Form.Item>
            </div>
          </Form>
        </div>
      </motion.div>

    </section>
  );
}
