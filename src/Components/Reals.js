import "../App.css";
import { motion, useInView } from "framer-motion";
import { useState, useRef } from "react";
import { Modal } from "antd";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import img1 from "../images/image1reals.svg";
import img2 from "../images/image2reals.svg";
import img3 from "../images/image3reals.svg";
import img4 from "../images/image4reals.svg";

const reals = [
  {
    img: img1,
    title: "رحلة أذربيجان 🔥",
    dest: "باكو، أذربيجان",
    views: "12.3k",
    likes: "1.8k",
    music: "صوت الشلالات",
    color: "#ff7f3e",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
  {
    img: img2,
    title: "جمال جورجيا ✨",
    dest: "تبليسي، جورجيا",
    views: "8.5k",
    likes: "1.2k",
    music: "موسيقى السفر",
    color: "#10b981",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  },
  {
    img: img3,
    title: "تركيا الساحرة 🌙",
    dest: "إسطنبول، تركيا",
    views: "15.7k",
    likes: "2.4k",
    music: "أنغام الأناضول",
    color: "#8b5cf6",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
  {
    img: img4,
    title: "دبي المدهشة 🏙️",
    dest: "دبي، الإمارات",
    views: "21.4k",
    likes: "3.1k",
    music: "ليالي دبي",
    color: "#f59e0b",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.88, rotateZ: 3 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    rotateZ: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const statsVariants = {
  rest: { opacity: 0, y: 10 },
  hover: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
};

export default function Reals() {
  const [currentVideo, setCurrentVideo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const openReel = (video) => {
    setCurrentVideo(video);
    setIsModalOpen(true);
  };

  return (
    <section
      id="reals"
      className="reals-section"
      ref={sectionRef}
      style={{ direction: "rtl" }}
    >
      <div className="container reals-inner">

        {/* ── Header ── */}
        <motion.div
          className="reals-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="reals-header-left">
            <span className="reals-eyebrow">
              <span className="reals-eyebrow-dot" />
              بث مباشر من رحلاتنا
            </span>
            <h2 className="reals-title">
              عروضنا في <span>ريلز</span>
            </h2>
            <p className="reals-subtitle">
              شاهد أحدث عروضنا السياحية في مقاطع قصيرة واضحة ومميزة
              — اختر وجهتك قبل أن تحجز!
            </p>

            {/* Stats bar */}
            <div className="reals-stats">
              {[
                { num: "50k+", label: "مشاهدة" },
                { num: "8k+",  label: "إعجاب"  },
                { num: "4",    label: "ريلز"   },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  className="reals-stat"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                >
                  <span className="reals-stat-num">{s.num}</span>
                  <span className="reals-stat-label">{s.label}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              className="reals-cta-btn"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              whileHover={{ scale: 1.04, boxShadow: "0 8px 28px rgba(255,127,62,0.5)" }}
              whileTap={{ scale: 0.97 }}
            >
              <PlayArrowRoundedIcon />
              شاهد كل الريلز
            </motion.button>
          </div>

        </motion.div>

        {/* ── Reels Grid ── */}
        <div className="reals-grid">
          {reals.map((reel, i) => (
            <motion.div
              key={i}
              className="reel-card"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover="hover"
              onClick={() => openReel(reel.video)}
              style={{ "--reel-color": reel.color }}
            >
              {/* Thumbnail */}
              <motion.img
                src={reel.img}
                alt={reel.title}
                className="reel-card__img"
                variants={{ hover: { scale: 1.08 } }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />

              {/* Gradient overlay */}
              <div className="reel-card__overlay" />

              {/* Glow on hover */}
              <motion.div
                className="reel-card__glow"
                variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                transition={{ duration: 0.3 }}
              />

              {/* Top bar: number + music */}
              <div className="reel-card__top">
                <span className="reel-num">0{i + 1}</span>
                <motion.span
                  className="reel-music"
                  variants={statsVariants}
                  initial="rest"
                >
                  <MusicNoteRoundedIcon fontSize="inherit" />
                  {reel.music}
                </motion.span>
              </div>

              {/* Center: Play button */}
              <div className="reel-card__play-wrap">
                <motion.div
                  className="reel-play-btn"
                  variants={{
                    rest: { scale: 1 },
                    hover: { scale: 1.18, backgroundColor: reel.color },
                  }}
                  transition={{ duration: 0.25 }}
                >
                  <PlayArrowRoundedIcon />
                </motion.div>
              </div>

              {/* Bottom info */}
              <div className="reel-card__bottom">
                <div className="reel-card__location">
                  <LocationOnRoundedIcon fontSize="inherit" />
                  <span>{reel.dest}</span>
                </div>
                <h3 className="reel-card__title">{reel.title}</h3>
                <motion.div
                  className="reel-card__stats"
                  variants={statsVariants}
                  initial="rest"
                >
                  <span className="reel-stat-pill">
                    <VisibilityRoundedIcon fontSize="inherit" />
                    {reel.views}
                  </span>
                  <span className="reel-stat-pill">
                    <FavoriteRoundedIcon fontSize="inherit" />
                    {reel.likes}
                  </span>
                </motion.div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Video Modal – portrait 9:16 ── */}
      <Modal
        title={null}
        open={isModalOpen}
        onCancel={() => { setIsModalOpen(false); setCurrentVideo(null); }}
        footer={null}
        destroyOnHidden
        centered
        width={360}
        styles={{
          content: {
            background: "#000",
            borderRadius: 24,
            padding: 0,
            overflow: "hidden",
          },
          mask: { backdropFilter: "blur(8px)" },
        }}
      >
        <div style={{ position: "relative", paddingBottom: "177.78%", background: "#000" }}>
          <video
            autoPlay
            controls
            src={currentVideo}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>
      </Modal>
    </section>
  );
}
