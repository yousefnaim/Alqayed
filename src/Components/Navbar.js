import { motion } from "framer-motion";
import "../App.css";
import logo from "../images/logo-landding.svg";
import iconNavbar from "../images/navbar- icon.svg";
import arrow from "../images/arrow-right.svg";
import { Button } from "antd";
import Menu from "../Components/Menue";
import { slideDown, staggerContainer, staggerChild } from "../utils/animations";

export default function Navbar() {
  return (
    <motion.div
      className="Navbar"
      style={{ direction: "rtl" }}
      initial="hidden"
      animate="visible"
      variants={slideDown}
    >
      <div className="bar">
        {/* Logo */}
        <motion.img
          src={logo}
          alt="Al Qayed Logo"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ cursor: "pointer" }}
        />

        {/* Middle Nav Links */}
        <motion.div
          className="mid-navbar"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {[
            { href: "#home", label: "الرئيسية" },
            { href: "#tourism-container", label: "البرامج السياحية" },
            { href: "#treps", label: "الجولات السياحية" },
            { href: "#trend", label: "التأشيرات السياحية" },
            { href: "#contact", label: "من نحن" },
            { href: "#reals", label: "المدونة" },
          ].map((item) => (
            <motion.div key={item.href} variants={staggerChild}>
              <a href={item.href}>{item.label}</a>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Section */}
        <motion.div
          className="left-navbar"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <img src={iconNavbar} alt="currency" />
          <p>درهم إماراتي</p>
          <img src={arrow} alt="arrow" />
          <Button className="button1-navbar" type="primary">
            تسجيل الدخول
          </Button>
          <Button className="button2-navbar">إنشاء حساب</Button>
        </motion.div>

        {/* Mobile Menu */}
        <Menu />
      </div>
    </motion.div>
  );
}
