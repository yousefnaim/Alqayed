import "../App.css";
import { motion } from "framer-motion";
import istanbol from "../images/istanbul.svg";
import teplesee from "../images/teplesee.svg";
import mosko from "../images/mocco.svg";
import krakrof from "../images/krakrof.svg";
import seravio from "../images/seravio.svg";
import {
  fadeUp,
  staggerContainer,
  staggerChild,
  viewportOptions,
} from "../utils/animations";

const topImages = [
  { src: istanbol, alt: "إسطنبول", label: "إسطنبول" },
  { src: teplesee, alt: "تبليسي", label: "تبليسي" },
];

const bottomImages = [
  { src: mosko, alt: "موسكو", label: "موسكو" },
  { src: krakrof, alt: "كراكوف", label: "كراكوف" },
  { src: seravio, alt: "سراييفو", label: "سراييفو" },
];

export default function Trend() {
  return (
    <div id="trend" className="trend" style={{ direction: "rtl" }}>
      <div className="container">
        {/* Heading */}
        <motion.div
          className="header-trend"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={fadeUp}
        >
          <h1 className="h1-trend">
            الوجهات <span>الرائجة</span>
          </h1>
          <p className="p-trend">
            استكشف أكثر الوجهات شهرة حول العالم لعطلتك القادمة
          </p>
        </motion.div>

        {/* Top two images */}
        <motion.div
          className="img-header-trend"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={staggerContainer}
        >
          {topImages.map((item, idx) => (
            <motion.div
              key={idx}
              className="trend-img-wrapper"
              variants={staggerChild}
              style={{ flex: 1 }}
            >
              <img src={item.src} alt={item.alt} />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom three images */}
        <motion.div
          className="img-footer-trend"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={staggerContainer}
        >
          {bottomImages.map((item, idx) => (
            <motion.div
              key={idx}
              className="trend-img-wrapper"
              variants={staggerChild}
              style={{ flex: 1 }}
            >
              <img src={item.src} alt={item.alt} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
