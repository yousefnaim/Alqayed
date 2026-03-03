import "../App.css";
import { motion } from "framer-motion";
import { MdOutlineArrowBack } from "react-icons/md";
import { FaMapMarkedAlt, FaBusAlt, FaHotel, FaPenFancy, FaPassport, FaHeadset } from "react-icons/fa";
import { viewportOptions } from "../utils/animations";

const services = [
  {
    icon: FaMapMarkedAlt,
    label: "البرامج السياحية",
    desc: "باقات سياحية متكاملة مصممة بعناية تشمل الإقامة والتنقلات والجولات.",
    color: "#ff7f3e",
    bg: "rgba(255,127,62,0.1)",
    tag: "الأكثر طلباً",
  },
  {
    icon: FaBusAlt,
    label: "الجولات السياحية",
    desc: "جولات ميدانية مع مرشدين محترفين تأخذك إلى أجمل المعالم والأماكن.",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.1)",
    tag: null,
  },
  {
    icon: FaHotel,
    label: "فنادق ومنتجعات",
    desc: "احجز أفضل الفنادق والمنتجعات بأسعار تنافسية مع ضمان أعلى مستويات الراحة.",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.1)",
    tag: null,
  },
  {
    icon: FaPenFancy,
    label: "مدونة السفر",
    desc: "نصائح واسترشادات من خبراء السفر تساعدك على التخطيط لرحلة مثالية.",
    color: "#10b981",
    bg: "rgba(16,185,129,0.1)",
    tag: "جديد",
  },
  {
    icon: FaPassport,
    label: "التأشيرات السياحية",
    desc: "نتولى كافة إجراءات التأشيرة بسرعة واحترافية لجميع الوجهات العالمية.",
    color: "#0ea5e9",
    bg: "rgba(14,165,233,0.1)",
    tag: null,
  },
  {
    icon: FaHeadset,
    label: "تواصل معنا",
    desc: "فريق دعم متاح على مدار الساعة لمساعدتك والإجابة على جميع استفساراتك.",
    color: "#f43f5e",
    bg: "rgba(244,63,94,0.1)",
    tag: null,
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 35 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.09, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function TourismServices() {
  return (
    <div className="TourismServices" style={{ direction: "rtl" }}>
      <div className="container" id="tourism-container">

        {/* ── Header ── */}
        <motion.div
          className="ts-header"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOptions}
          transition={{ duration: 0.65 }}
        >
          <div>
            <span className="ts-eyebrow">
              <FaMapMarkedAlt style={{ marginLeft: "6px", verticalAlign: "middle" }} />
              خدماتنا
            </span>
            <h2 className="ts-title">
              خدماتنا السياحية <span>المتكاملة</span>
            </h2>
            <p className="ts-subtitle">
              من البرامج السياحية والجولات الميدانية إلى الفنادق والتأشيرات،
              نوفر لك كل ما تحتاجه لرحلة مريحة وخالية من المتاعب.
            </p>
          </div>
          <motion.button
            className="ts-view-all"
            whileHover={{ scale: 1.04, x: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            عرض الكل <MdOutlineArrowBack style={{ fontSize: "17px", verticalAlign: "middle" }} />
          </motion.button>
        </motion.div>

        {/* ── Service Cards Grid ── */}
        <div className="ts-grid">
          {services.map((svc, i) => {
            const IconComp = svc.icon;
            return (
              <motion.div
                key={i}
                className="ts-card"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
                variants={cardVariant}
                whileHover="hover"
              >
                {/* Tag badge */}
                {svc.tag && (
                  <span
                    className="ts-tag"
                    style={{ background: svc.color, color: "white" }}
                  >
                    {svc.tag}
                  </span>
                )}

                {/* Icon */}
                <motion.div
                  className="ts-icon-wrap"
                  style={{ background: svc.bg }}
                  variants={{
                    hover: { scale: 1.12, rotate: -4, transition: { duration: 0.3 } },
                  }}
                >
                  <IconComp style={{ fontSize: "32px", color: svc.color }} />
                </motion.div>

                {/* Content */}
                <h3 className="ts-card-title">{svc.label}</h3>
                <p className="ts-card-desc">{svc.desc}</p>

                {/* Link */}
                <motion.div
                  className="ts-card-link"
                  style={{ color: svc.color }}
                  variants={{
                    hover: { x: -4, transition: { duration: 0.25 } },
                  }}
                >
                  اكتشف الآن
                  <MdOutlineArrowBack style={{ fontSize: "15px", marginRight: "4px", verticalAlign: "middle" }} />
                </motion.div>

                {/* Bottom accent bar */}
                <motion.div
                  className="ts-card-bar"
                  style={{ background: svc.color }}
                  initial={{ scaleX: 0 }}
                  variants={{
                    hover: { scaleX: 1, transition: { duration: 0.35 } },
                  }}
                />
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
