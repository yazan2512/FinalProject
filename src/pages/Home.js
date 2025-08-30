import React from "react";
import "./style/home.css";

const Home = () => {
  return (
    <section className="home">
      <div className="home-content">
        <h1 className="home-title">Welcome to My Website</h1>
        <p className="home-text">
          This is a modern React homepage example.  
          You can add your own description here.
        </p>
        <button className="home-btn">Get Started</button>
      </div>

      <div className="home-image">
        <img src="/images/img1.jpg" alt="Hero" />
      </div>
    </section>
  );
};

export default Home;
