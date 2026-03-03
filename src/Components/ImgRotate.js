import { motion } from "framer-motion";
import "../App.css";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import StarIcon from "@mui/icons-material/Star";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import img1 from "../images/img1-rotatenew.svg";
import img2 from "../images/img-rotate2.svg";
import img3 from "../images/img3-rotatenew.svg";
import { viewportOptions } from "../utils/animations";
import { MdFlight } from "react-icons/md";

const destinations = [
  {
    img: img2,
    country: "إسطنبول",
    flag: "🇹🇷",
    region: "تركيا",
    rating: 4.9,
    duration: "٧ أيام",
    price: "٢,٤٥٠",
    featured: true,
    tag: "الأكثر حجزاً",
    tagColor: "#ff7f3e",
  },
  {
    img: img1,
    country: "باكو",
    flag: "🇦🇿",
    region: "أذربيجان",
    rating: 4.7,
    duration: "٥ أيام",
    price: "١,٨٩٠",
    featured: false,
    tag: "عرض خاص",
    tagColor: "#10b981",
  },
  {
    img: img3,
    country: "تبليسي",
    flag: "🇬🇪",
    region: "جورجيا",
    rating: 4.8,
    duration: "٦ أيام",
    price: "٢,١٠٠",
    featured: false,
    tag: null,
    tagColor: null,
  },
];

const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.13, delayChildren: 0.1 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function ImgRotate() {
  return (
    <div className="dest-section" style={{ direction: "rtl" }} id="destinations">
      <div className="container">

        {/* ── Header ── */}
        <motion.div
          className="dest-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOptions}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="ts-eyebrow">
              <PublicOutlinedIcon style={{ fontSize: "15px", verticalAlign: "middle", marginLeft: "5px" }} />
              وجهاتنا
            </span>
            <h2 className="ts-title">
              استكشف <span>وجهاتنا المميزة</span>
            </h2>
            <p className="ts-subtitle">
              رحلات مصممة بعناية إلى أجمل الوجهات، بأسعار تنافسية وخدمة لا مثيل لها
            </p>
          </div>
          <motion.button
            className="ts-view-all"
            whileHover={{ scale: 1.04, x: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            كل الوجهات <ArrowBackIcon style={{ fontSize: "17px" }} />
          </motion.button>
        </motion.div>

        {/* ── Destinations Grid ── */}
        <motion.div
          className="dest-grid"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={containerVariant}
        >
          {/* Featured large card */}
          <motion.div
            className="dest-card dest-card-featured"
            variants={cardVariant}
            whileHover={{ scale: 1.015, transition: { duration: 0.35 } }}
          >
            <div
              className="dest-bg"
              style={{ backgroundImage: `url(${destinations[0].img})` }}
            />
            <div className="dest-overlay dest-overlay-strong" />

            {/* Tag */}
            <span
              className="dest-tag"
              style={{ background: destinations[0].tagColor }}
            >
              {destinations[0].tag}
            </span>

            {/* Rating */}
            <div className="dest-rating-pill">
              <StarIcon style={{ fontSize: "14px", color: "#fbbf24" }} />
              <span>{destinations[0].rating}</span>
            </div>

            {/* Bottom info */}
            <div className="dest-info">
              <div className="dest-location">
                <LocationOnIcon style={{ fontSize: "16px", color: "rgba(255,255,255,0.8)" }} />
                <span>{destinations[0].region} {destinations[0].flag}</span>
              </div>
              <h3 className="dest-name">{destinations[0].country}</h3>
              <div className="dest-meta">
                <div className="dest-meta-item">
                  <AccessTimeIcon style={{ fontSize: "14px" }} />
                  <span>{destinations[0].duration}</span>
                </div>
                <div className="dest-price-tag">
                  من <strong>{destinations[0].price}</strong> د.إ
                </div>
              </div>
              <motion.button
                className="dest-btn"
                whileHover={{ scale: 1.05, backgroundColor: "#ff7f3e", color: "white" }}
                whileTap={{ scale: 0.97 }}
              >
                احجز الآن <ArrowBackIcon style={{ fontSize: "15px" }} />
              </motion.button>
            </div>
          </motion.div>

          {/* Two smaller cards stacked */}
          <div className="dest-col-small">
            {destinations.slice(1).map((dest, i) => (
              <motion.div
                key={i}
                className="dest-card dest-card-small"
                variants={cardVariant}
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              >
                <div
                  className="dest-bg"
                  style={{ backgroundImage: `url(${dest.img})` }}
                />
                <div className="dest-overlay" />

                {/* Tag */}
                {dest.tag && (
                  <span className="dest-tag" style={{ background: dest.tagColor }}>
                    {dest.tag}
                  </span>
                )}

                {/* Rating pill */}
                <div className="dest-rating-pill">
                  <StarIcon style={{ fontSize: "13px", color: "#fbbf24" }} />
                  <span>{dest.rating}</span>
                </div>

                {/* Info */}
                <div className="dest-info">
                  <div className="dest-location">
                    <LocationOnIcon style={{ fontSize: "14px", color: "rgba(255,255,255,0.8)" }} />
                    <span>{dest.region} {dest.flag}</span>
                  </div>
                  <h3 className="dest-name dest-name-sm">{dest.country}</h3>
                  <div className="dest-meta">
                    <div className="dest-meta-item">
                      <AccessTimeIcon style={{ fontSize: "13px" }} />
                      <span>{dest.duration}</span>
                    </div>
                    <div className="dest-price-tag">
                      من <strong>{dest.price}</strong> د.إ
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>

        {/* ── Stats Row ── */}
        <motion.div
          className="dest-stats"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOptions}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {[
            { val: "+50",    label: "وجهة سياحية", IconComp: PublicOutlinedIcon,     color: "#3b82f6" },
            { val: "+5,000", label: "رحلة ناجحة",  IconComp: MdFlight,               color: "#ff7f3e" },
            { val: "98%",    label: "رضا العملاء",  IconComp: StarIcon,               color: "#f59e0b" },
            { val: "24/7",   label: "دعم متواصل",   IconComp: SupportAgentOutlinedIcon, color: "#10b981" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="dest-stat-item"
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
            >
              <span className="dest-stat-icon" style={{ color: stat.color }}>
                <stat.IconComp style={{ fontSize: "22px" }} />
              </span>
              <span className="dest-stat-val">{stat.val}</span>
              <span className="dest-stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
