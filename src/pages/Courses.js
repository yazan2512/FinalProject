import React from "react";
import "./style/courses.css";

const courses = [
  {
    id: 1,
    title: " Artificial Intelligence",
    description: "AI is a groundbreaking technology shaping the future of industries",
    lessons: 25,
    duration: "8h 30m",
    level: "All Levels",
    rating: 4.5,
    price: 150,
    image: "https://sbscyber.com/hs-fs/hubfs/Images/BlogImages/AdobeStock_604631734.jpeg?width=8000&height=4064&name=AdobeStock_604631734.jpeg",
  },
  {
    id: 2,
    title: "Web Development Bootcamp",
    description: "Master HTML, CSS, and JavaScript from scratch.",
    lessons: 40,
    duration: "12h 15m",
    level: "Beginner",
    rating: 5,
    price: 200,
    image: "https://blog.pwskills.com/wp-content/uploads/2023/05/Untitled-1-1.png",
  },
  {
    id: 3,
    title: "Data Science Fundamentals",
    description: "Introduction to data analysis and machine learning.",
    lessons: 30,
    duration: "10h",
    level: "Intermediate",
    rating: 4,
    price: 180,
    image: "https://www.infosectrain.com/wp-content/uploads/2021/06/fundamentals-of-data-science-300x170.jpg",
  },
  {
    id: 4,
    title: "UI/UX Design Principles",
    description: "Design modern and user-friendly interfaces.",
    lessons: 20,
    duration: "7h 45m",
    level: "All Levels",
    rating: 4.7,
    price: 170,
    image: "https://blog.pwskills.com/wp-content/uploads/2025/07/UX-Design-Principles.jpg",
  },
  {
    id: 5,
    title: "Cybersecurity Basics",
    description: "Understand threats and secure your applications.",
    lessons: 35,
    duration: "9h",
    level: "Beginner",
    rating: 4.3,
    price: 160,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa0ZA5Jn3xCJ_5QUtnd6UpjG7qpXGYeR9_3A&s",
  },
  {
    id: 6,
    title: "Cloud Computing Essentials",
    description: "Get started with AWS, Azure, and Google Cloud.",
    lessons: 28,
    duration: "11h 10m",
    level: "Intermediate",
    rating: 4.8,
    price: 210,
    image: "https://d3mxt5v3yxgcsr.cloudfront.net/courses/5212/course_5212_image.png",
  },
];

export default function CoursesPage() {
  return (
    <div className="courses-container">
      {courses.map((course) => (
        <div key={course.id} className="course-card">
          <div className="image-container">
            <img src={course.image} alt={course.title} />
            <span className="price-circle">${course.price}</span>
          </div>

          <button className="course-btn">{course.title.split(" ")[0]}</button>

          <h3>{course.title}</h3>
          <p>{course.description}</p>

          <div className="course-details">
            <span>{course.lessons} lessons</span>
            <span>{course.duration}</span>
          </div>

          <div className="rating">
            {"⭐".repeat(Math.round(course.rating))}
            {"☆".repeat(5 - Math.round(course.rating))}
          </div>

          <p className="level">{course.level}</p>
        </div>
      ))}
    </div>
  );
}
