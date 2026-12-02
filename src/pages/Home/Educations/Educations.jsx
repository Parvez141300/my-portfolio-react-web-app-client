import React from "react";
import {
  FaAward,
  FaLayerGroup,
  FaUniversity,
  FaUserGraduate,
} from "react-icons/fa";
import { MdGrade, MdOutlineMenuBook } from "react-icons/md";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { Fade } from "react-awesome-reveal";

const educations = [
  {
    id: 1,
    level: "Diploma-in-Engineering",
    institute: "Munshiganj Polytechnic Institute",
    duration: "2018 - 2023",
    group: "Computer Technology",
    board: "BTEB",
    gpa: "3.83 out of 4",
    description:
      "I completed a 4-year Diploma in Computer Science & Technology from Munshiganj Polytechnic Institute under the Bangladesh Technical Education Board (BTEB). My coursework covered programming (C, Java, Python), networking, database management, and PC hardware, with hands-on training through a mandatory 6-month industrial attachment. I developed practical skills in software troubleshooting, system maintenance, and project development.",
    key_achievements: [
      "Completed 4-year Diploma in Computer Science & Technology",
      "Hands-on industrial training for 6 months",
      "Developed practical skills in software and hardware",
    ],
  },
  {
    id: 2,
    level: "Secondary School Certificate (S.S.C)",
    institute: "Dattapara Nabadiganta High School",
    duration: "2017 - 2018",
    group: "Business Studies",
    board: "Dhaka",
    gpa: "4.33 out of 5",
    description:
      "I completed my Secondary School Certificate (SSC) in Business Studies from Dattapara Nabadiganta High School, where I gained a strong foundation in accounting, commerce, and economics. The curriculum honed my analytical skills and understanding of business operations, preparing me for further academic and professional pursuits in the commercial sector.",
    key_achievements: [
      "Strong foundation in accounting, commerce, and economics",
      "Developed analytical and business understanding skills",
    ],
  },
];

// daisyUI v5 theme variables (they switch automatically with light/night)
const cardBg = "var(--color-base-100)";
const cardBorder = "var(--color-base-300)";

const Educations = () => {
  return (
    <div
      id="educations"
      className="max-w-10/12 mx-auto space-y-8 md:space-y-12 min-h-[calc(100vh-73px)]"
    >
      <Fade direction="down" triggerOnce>
        <div className="flex justify-center items-center gap-2">
          <span className="text-secondary">
            <MdOutlineMenuBook size={30} />
          </span>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-center flex items-center gap-2">
            My <span className="underline text-primary">Education</span>
          </h2>
        </div>
      </Fade>

      <VerticalTimeline className="!m-0" lineColor={cardBorder}>
        {educations.map((education) => (
          <VerticalTimelineElement
            key={education.id}
            className="vertical-timeline-element--education"
            contentStyle={{
              background: cardBg,
              color: "var(--color-base-content)",
              border: `1px solid ${cardBorder}`,
              padding: "1.25rem",
              borderRadius: "var(--radius-box)",
              boxShadow: "0 4px 10px -2px rgba(0, 0, 0, 0.15)",
            }}
            contentArrowStyle={{ borderRight: `7px solid ${cardBorder}` }}
            date={education.duration}
            dateClassName="text-primary font-semibold"
            iconStyle={{
              background: "var(--color-secondary)",
              color: "var(--color-secondary-content)",
              boxShadow: `0 0 0 4px ${cardBorder}`,
            }}
            icon={<FaUserGraduate size={20} />}
          >
            <div className="space-y-2">
              <h3 className="vertical-timeline-element-title text-xl flex items-center gap-2 font-bold">
                <FaUniversity className="text-primary shrink-0" />
                {education.institute}
              </h3>
              <h4 className="vertical-timeline-element-subtitle text-sm flex items-center gap-2">
                <FaUserGraduate size={15} /> {education.level}
              </h4>
              <p className="text-justify">{education.description}</p>

              <div className="flex flex-wrap gap-2 mt-2">
                <span className="badge badge-secondary flex items-center gap-2 h-fit">
                  <FaLayerGroup /> Group: {education.group}
                </span>
                <span className="badge badge-secondary flex items-center gap-2 h-fit">
                  <MdGrade /> GPA: {education.gpa}
                </span>
                <span className="badge badge-secondary flex items-center gap-2 h-fit">
                  Board: {education.board}
                </span>
              </div>

              <h5 className="flex items-center gap-2 font-bold mt-2">
                <FaAward className="text-primary" />
                Key Achievements
              </h5>
              <ul className="list-disc list-inside space-y-1">
                {education.key_achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </div>
          </VerticalTimelineElement>
        ))}
      </VerticalTimeline>
    </div>
  );
};

export default Educations;
