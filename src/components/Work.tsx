import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  const projects = [
    {
      name: "Study-Notion",
      category: "Full Stack Web Application",
      period: "Dec 2025 - Jan 2026",
      tools: "React.js, Node.js, Express.js, MongoDB, JWT, REST APIs",
      description:
        "Full-stack ed-tech platform supporting 100+ users with secure authentication, authorization, optimized user flows, and dashboard design that improved course completion by 25%.",
      link: "https://studynotion-frontend.vercel.app/",
      image: "/images/study-notion.jpeg",
    },
    {
      name: "ERP Jewelry",
      category: "Node.js / Express",
      period: "May 2024 - Jul 2024",
      tools: "Node.js, Express.js, REST APIs, Inventory Logic",
      description:
        "ERP-based jewellery website with real-time gold and silver pricing, inventory tracking, and bulk discount logic, improving pricing accuracy by 30% and sales efficiency by 25%.",
      link: "https://github.com/harshitchauhan7/Jew-ERP",
      image: "/images/erp-jewelry.jpeg",
    },
    {
      name: "Budget Warrior",
      category: "React Application",
      period: "Jan 2023 - Mar 2023",
      tools: "React.js, JavaScript, State Management, Responsive UI",
      description:
        "Personal finance app for real-time expense tracking with optimized state management and data handling, improving app performance by 15%.",
      link: "https://github.com/harshitchauhan7/Budge-Worrier",
      image: "/images/budget-warrior.jpeg",
    },
  ];

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                    <p>{project.period}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <h4 className="work-description-title">Impact</h4>
                <p>{project.description}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={`${project.name} project preview`}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
