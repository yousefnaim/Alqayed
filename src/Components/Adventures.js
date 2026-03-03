import "../App.css";
import { motion } from "framer-motion";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import img1 from "../images/news1.svg";
import img2 from "../images/news2.svg";
import img3 from "../images/news3.svg";
import { fadeUp, fadeLeft, fadeRight, staggerContainer, staggerChild, viewportOptions } from "../utils/animations";
import { FaNewspaper } from "react-icons/fa";

const articles = [
  {
    img: img3,
    category: "وجهات سياحية",
    categoryColor: "#ff7f3e",
    time: "٨ دقائق",
    date: "٢ سبتمبر ٢٠٢٥",
    title: "أفضل وجهات المغامرات في الشرق الأوسط لعام ٢٠٢٥",
    excerpt: "اكتشف أجمل الأماكن الطبيعية والتاريخية في المنطقة، من الصحاري الخلابة إلى الجبال الشاهقة والشواطئ الهادئة.",
    featured: true,
  },
  {
    img: img2,
    category: "صحة المسافر",
    categoryColor: "#10b981",
    time: "١٠ دقائق",
    date: "١ سبتمبر ٢٠٢٥",
    title: "كيف تحافظ على صحتك أثناء السفر لمسافات طويلة",
    excerpt: "نصائح من خبراء الصحة للبقاء نشيطاً خلال رحلات السفر الطويلة.",
  },
  {
    img: img1,
    category: "نصائح السفر",
    categoryColor: "#6366f1",
    time: "٥ دقائق",
    date: "٣٠ أغسطس ٢٠٢٥",
    title: "٥ أطعمة خارقة يجب أن تتضمنها في حقيبة سفرك",
    excerpt: "وجبات خفيفة ومغذية تُرافقك في كل رحلة وتحافظ على طاقتك.",
  },
];

const featured = articles[0];
const secondary = articles.slice(1);

export default function Adventures() {
  return (
    <section id="adventures" className="blog-section" style={{ direction: "rtl" }}>
      <div className="container">

        {/* ── Header ── */}
        <motion.div
          className="blog-header"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={fadeUp}
        >
          <div>
            <span className="blog-eyebrow">
              <FaNewspaper style={{ marginLeft: "6px", verticalAlign: "middle" }} />
              المدونة السياحية
            </span>
            <h2 className="blog-title">
              أحدث <span>المقالات</span> والنصائح
            </h2>
          </div>
          <motion.a
            href="#"
            className="blog-see-all"
            whileHover={{ x: -4 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            كل المقالات ←
          </motion.a>
        </motion.div>

        {/* ── Editorial Grid ── */}
        <motion.div
          className="blog-grid"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={staggerContainer}
        >

          {/* Featured Article */}
          <motion.article
            className="blog-featured"
            variants={fadeLeft}
            whileHover="hover"
          >
            <div className="blog-featured__img-wrap">
              <motion.img
                src={featured.img}
                alt={featured.title}
                className="blog-featured__img"
                variants={{ hover: { scale: 1.06 } }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
              <div className="blog-featured__overlay" />
            </div>

            {/* Content over image */}
            <div className="blog-featured__content">
              <span
                className="blog-cat-tag"
                style={{ "--cat-color": featured.categoryColor }}
              >
                {featured.category}
              </span>
              <h3 className="blog-featured__title">{featured.title}</h3>
              <p className="blog-featured__excerpt">{featured.excerpt}</p>
              <div className="blog-featured__meta">
                <span className="blog-meta-item">
                  <AccessTimeIcon fontSize="inherit" />
                  {featured.time}
                </span>
                <span className="blog-meta-item">
                  <CalendarTodayOutlinedIcon fontSize="inherit" />
                  {featured.date}
                </span>
              </div>
              <motion.button
                className="blog-featured__btn"
                variants={{ hover: { gap: "12px" } }}
                transition={{ duration: 0.2 }}
              >
                اقرأ المقال
                <ArrowForwardIcon fontSize="small" />
              </motion.button>
            </div>
          </motion.article>

          {/* Secondary Articles */}
          <motion.div className="blog-secondary" variants={fadeRight}>
            {secondary.map((article, i) => (
              <motion.article
                key={i}
                className="blog-side-card"
                variants={staggerChild}
                whileHover={{ x: -4, transition: { duration: 0.2 } }}
              >
                <div className="blog-side-card__img-wrap">
                  <img
                    src={article.img}
                    alt={article.title}
                    className="blog-side-card__img"
                  />
                </div>
                <div className="blog-side-card__body">
                  <span
                    className="blog-cat-tag blog-cat-tag--sm"
                    style={{ "--cat-color": article.categoryColor }}
                  >
                    {article.category}
                  </span>
                  <h3 className="blog-side-card__title">{article.title}</h3>
                  <p className="blog-side-card__excerpt">{article.excerpt}</p>
                  <div className="blog-side-card__footer">
                    <div className="blog-side-meta">
                      <span className="blog-meta-item">
                        <AccessTimeIcon fontSize="inherit" />
                        {article.time}
                      </span>
                      <span className="blog-meta-item">
                        <CalendarTodayOutlinedIcon fontSize="inherit" />
                        {article.date}
                      </span>
                    </div>
                    <button className="blog-side-card__link">
                      تابع القراءة <ArrowForwardIcon fontSize="inherit" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
