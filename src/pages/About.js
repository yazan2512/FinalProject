import { FaLaptopCode, FaChalkboardTeacher, FaUsers } from "react-icons/fa";
import "./style/About.css";

export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-container">
        
        {/* النصوص (يسار) */}
        <div className="about-text">
          <h2>Learn new skills to go ahead for your career</h2>
          <p>
            Unlock your potential with world-class learning, guided by expert
            instructors and designed for your growth.
          </p>
          
          <div className="about-icons">
            <div className="icon-box">
              <FaLaptopCode size={28} />
              <span>Learn anywhere</span>
            </div>
            <div className="icon-box">
              <FaChalkboardTeacher size={28} />
              <span>Expert instructors</span>
            </div>
            <div className="icon-box">
              <FaUsers size={28} />
              <span>Team management</span>
            </div>
          </div>
        </div>

        {/* الصورة (يمين) */}
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Learning"
          />
        </div>
      </div>
    </section>
  );
}
