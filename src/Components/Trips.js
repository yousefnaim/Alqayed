import "../App.css";
import { motion } from "framer-motion";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import img1 from "../images/img1-trips.svg";
import img2 from "../images/img2-trips.svg";
import img3 from "../images/img3-trips.svg";
import img4 from "../images/img4-trips.svg";
import img5 from "../images/img5-trips.svg";
import img6 from "../images/img6-trips.svg";
import { fadeUp, staggerContainer, staggerChild, viewportOptions } from "../utils/animations";
import { MdFlight } from "react-icons/md";
import { FaStar, FaMapMarkerAlt, FaFire, FaRegHeart } from "react-icons/fa";

const trips = [
  { img: img1, title: "كازاخستان", region: "آسيا الوسطى",  distance: "1,123 كم", rating: "4.9", reviews: "2.3k", price: "من 299$", hot: true,  tag: "asia" },
  { img: img2, title: "بولندا",    region: "أوروبا الشرقية", distance: "3,123 كم", rating: "4.7", reviews: "1.8k", price: "من 449$", tag: "europe" },
  { img: img3, title: "جورجيا",   region: "القوقاز",         distance: "4,852 كم", rating: "4.8", reviews: "3.1k", price: "من 389$", tag: "europe" },
  { img: img4, title: "الإمارات", region: "الخليج العربي",  distance: "1,471 كم", rating: "4.9", reviews: "5.2k", price: "من 199$", tag: "middleeast" },
  { img: img5, title: "تركيا",    region: "جنوب أوروبا",    distance: "3,451 كم", rating: "4.8", reviews: "8.9k", price: "من 329$", tag: "europe" },
  { img: img6, title: "أذربيجان", region: "القوقاز",         distance: "2,254 كم", rating: "4.6", reviews: "1.2k", price: "من 279$", tag: "asia" },
];

const filters = [
  { label: "الكل",         value: "all" },
  { label: "آسيا",         value: "asia" },
  { label: "أوروبا",       value: "europe" },
  { label: "الشرق الأوسط", value: "middleeast" },
];

export default function Trips() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered = activeFilter === "all"
    ? trips
    : trips.filter((t) => t.tag === activeFilter);

  return (
    <section id="treps" className="trips-section" style={{ direction: "rtl" }}>
      <div className="container">

        {/* ── Header ── */}
        <motion.div
          className="trips-header"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={fadeUp}
        >
          <div>
            <span className="trips-eyebrow">
              <MdFlight style={{ marginLeft: "5px", verticalAlign: "middle" }} />
              وجهاتنا السياحية
            </span>
            <h2 className="trips-main-title">
              السياحة مع <span>القائد غير</span>
            </h2>
            <p className="trips-subtitle">اختر وجهتك المفضلة واستمتع بتجربة سفر لا تُنسى</p>
          </div>
          <a href="#contact" className="trips-see-all">عرض الكل ←</a>
        </motion.div>

        {/* ── Filter Pills ── */}
        <motion.div
          className="trips-filters"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={staggerContainer}
        >
          {filters.map((f) => (
            <motion.button
              key={f.value}
              variants={staggerChild}
              className={`trips-filter-btn ${activeFilter === f.value ? "active" : ""}`}
              onClick={() => setActiveFilter(f.value)}
              whileTap={{ scale: 0.95 }}
            >
              {f.label}
            </motion.button>
          ))}
        </motion.div>

        {/* ── Swiper ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={fadeUp}
        >
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={20}
            slidesPerView={4}
            breakpoints={{
              0:    { slidesPerView: 1.2 },
              480:  { slidesPerView: 2 },
              768:  { slidesPerView: 3 },
              1100: { slidesPerView: 4 },
            }}
            className="trips-swiper"
          >
            {filtered.map((trip, i) => (
              <SwiperSlide key={trip.title}>
                <motion.div
                  className="trip-card-v2"
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                >
                  {/* Image */}
                  <div className="trip-card-v2__img-wrap">
                    <img src={trip.img} alt={trip.title} className="trip-card-v2__img" />
                    {trip.hot && (
                      <span className="trip-card-v2__hot">
                        <FaFire style={{ marginLeft: "3px", verticalAlign: "middle" }} />
                        الأكثر طلباً
                      </span>
                    )}
                    <span className="trip-card-v2__heart">
                      <FaRegHeart />
                    </span>
                  </div>

                  {/* Body */}
                  <div className="trip-card-v2__body">
                    <div className="trip-card-v2__top-row">
                      <span className="trip-card-v2__region">{trip.region}</span>
                      <span className="trip-card-v2__rating">
                        <FaStar style={{ color: "#f59e0b", marginLeft: "3px", verticalAlign: "middle" }} />
                        {trip.rating} <em>({trip.reviews})</em>
                      </span>
                    </div>
                    <h3 className="trip-card-v2__title">{trip.title}</h3>
                    <div className="trip-card-v2__bottom-row">
                      <span className="trip-card-v2__dist">
                        <FaMapMarkerAlt style={{ marginLeft: "4px", verticalAlign: "middle", color: "#ff7f3e" }} />
                        {trip.distance}
                      </span>
                      <button className="trip-card-v2__btn">احجز</button>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

      </div>
    </section>
  );
}
