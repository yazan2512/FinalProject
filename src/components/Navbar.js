import React from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css"; 

function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>LMS</div>
      <nav>
        <ul className={styles.navLinks}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/courses">Courses</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
