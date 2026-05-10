import "./styles/Career.css";

const Career = () => {
  const entries = [
    {
      role: "Junior Web Developer",
      place: "K and A Technology, Noida",
      date: "Apr 2025 - Present",
      description:
        "Engineered and maintained 3+ responsive MERN applications, improved page load speed by 20%, built reusable React components, integrated REST APIs, and resolved 25+ UI/UX bugs.",
    },
    {
      role: "Software Engineering Intern",
      place: "Dataman Computer System",
      date: "Nov 2023 - Jan 2024",
      description:
        "Designed an ed-tech platform for course purchase, access, tracking, upload workflows, and admin management, improving engagement by 20% and reducing manual operations by 30%.",
    },
    {
      role: "B.E. Computer Science",
      place: "Chandigarh University, Mohali",
      date: "Aug 2022 - 2025",
      description:
        "Bachelor of Engineering in Computer Science and Engineering with GPA 7.18.",
    },
    {
      role: "Diploma",
      place: "Rustam ji Institute of Technology (BSF)",
      date: "Mar 2018 - Mar 2022",
      description: "Diploma program completed with GPA 7.44.",
    },
    {
      role: "Certifications & Publication",
      place: "Azure, Oracle Cloud, Research",
      date: "2023 - 2025",
      description:
        "Microsoft Azure Fundamentals AZ-900, Oracle Cloud Infrastructure 2025 DevOps Professional, Oracle Cloud Infrastructure 2024 Generative AI Professional, and Predictive Performance in Automotive Industries publication.",
    },
  ];

  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {entries.map((entry) => (
            <div className="career-info-box" key={entry.role}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{entry.role}</h4>
                  <h5>{entry.place}</h5>
                </div>
                <h3>{entry.date}</h3>
              </div>
              <p>{entry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
