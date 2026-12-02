import React from "react";
import CountUp from "react-countup";
import ProgressBar from "@ramonak/react-progress-bar";
import { Slide } from "react-awesome-reveal";
import {
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaElementor,
  FaFigma,
  FaGithub,
  FaHtml5,
  FaNodeJs,
  FaReact,
  FaTable,
  FaTools,
  FaUserShield,
  FaWordpress,
  FaWpforms,
} from "react-icons/fa";
import { FaCirclePlus, FaUserGear } from "react-icons/fa6";
import {
  RiNextjsFill,
  RiSendBackward,
  RiTailwindCssFill,
  RiUserSearchFill,
} from "react-icons/ri";
import {
  SiAdobeillustrator,
  SiAdobephotoshop,
  SiCloudinary,
  SiDaisyui,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMaterialdesignicons,
  SiMongodb,
  SiNetlify,
  SiPixlr,
  SiPostgresql,
  SiPrisma,
  SiReactquery,
  SiRender,
  SiTypescript,
  SiVercel,
  SiZod,
} from "react-icons/si";
import { AiTwotoneApi } from "react-icons/ai";
import { IoCloudDoneSharp } from "react-icons/io5";
import { VscVscode } from "react-icons/vsc";
import { LuLibraryBig } from "react-icons/lu";

const ICON_SIZE = 20;

/* ---------- DATA ---------- */

const frontEndSkills = [
  {
    skill: "HTML",
    icon: <FaHtml5 size={ICON_SIZE} />,
    percentage: 95,
    color: "#e34f26",
  },
  {
    skill: "CSS",
    icon: <FaCss3Alt size={ICON_SIZE} />,
    percentage: 85,
    color: "#264de4",
  },
  {
    skill: "Tailwind",
    icon: <RiTailwindCssFill size={ICON_SIZE} />,
    percentage: 95,
    color: "#38b2ac",
  },
  {
    skill: "DaisyUI",
    icon: <SiDaisyui size={ICON_SIZE} />,
    percentage: 75,
    color: "#f0abfc",
  },
  {
    skill: "JavaScript",
    icon: <SiJavascript size={ICON_SIZE} />,
    percentage: 70,
    color: "#f7df1e",
  },
  {
    skill: "TypeScript",
    icon: <SiTypescript size={ICON_SIZE} />,
    percentage: 65,
    color: "#3178C6",
  },
  {
    skill: "React.js",
    icon: <FaReact size={ICON_SIZE} />,
    percentage: 85,
    color: "#61dafb",
  },
  {
    skill: "Next.js",
    icon: <RiNextjsFill size={ICON_SIZE} />,
    percentage: 75,
    color: "#6b7280",
  },
];

// NEW category: data fetching, forms, tables & validation
const librarySkills = [
  {
    skill: "TanStack Query",
    icon: <SiReactquery size={ICON_SIZE} />,
    percentage: 75,
    color: "#FF4154",
  },
  {
    skill: "TanStack Form",
    icon: <FaWpforms size={ICON_SIZE} />,
    percentage: 65,
    color: "#F97316",
  },
  {
    skill: "TanStack Table",
    icon: <FaTable size={ICON_SIZE} />,
    percentage: 65,
    color: "#EAB308",
  },
  {
    skill: "Zod Validation",
    icon: <SiZod size={ICON_SIZE} />,
    percentage: 70,
    color: "#3E67B1",
  },
];

const deploymentSkills = [
  {
    skill: "Vercel (Frontend)",
    icon: <SiVercel size={ICON_SIZE} />,
    percentage: 90,
    color: "#6b7280",
  },
  {
    skill: "Render (Backend)",
    icon: <SiRender size={ICON_SIZE} />,
    percentage: 80,
    color: "#46E3B7",
  },
  {
    skill: "Netlify",
    icon: <SiNetlify size={ICON_SIZE} />,
    percentage: 95,
    color: "#00C7B7",
  },
  {
    skill: "Firebase",
    icon: <SiFirebase size={ICON_SIZE} />,
    percentage: 80,
    color: "#FFCA28",
  },
  {
    skill: "Cloudinary",
    icon: <SiCloudinary size={ICON_SIZE} />,
    percentage: 75,
    color: "#FF5C8D",
  },
];

const designSkills = [
  {
    skill: "Figma",
    icon: <FaFigma size={ICON_SIZE} />,
    percentage: 80,
    color: "#F24E1E",
  },
  {
    skill: "Pixso",
    icon: <SiPixlr size={ICON_SIZE} />,
    percentage: 75,
    color: "#FFCD00",
  },
];

const backEndSkills = [
  {
    skill: "Node.js",
    icon: <FaNodeJs size={ICON_SIZE} />,
    percentage: 60,
    color: "#68A063",
  },
  {
    skill: "Express.js",
    icon: <SiExpress size={ICON_SIZE} />,
    percentage: 70,
    color: "#6b7280",
  },
  {
    skill: "API",
    icon: <AiTwotoneApi size={ICON_SIZE} />,
    percentage: 80,
    color: "#FF6B00",
  },
];

const databaseSkills = [
  {
    skill: "PostgreSQL",
    icon: <SiPostgresql size={ICON_SIZE} />,
    percentage: 70,
    color: "#336791",
  },
  {
    skill: "Prisma ORM",
    icon: <SiPrisma size={ICON_SIZE} />,
    percentage: 70,
    color: "#5A67D8",
  },
  {
    skill: "MongoDB",
    icon: <SiMongodb size={ICON_SIZE} />,
    percentage: 80,
    color: "#4DB33D",
  },
];

const authenticationSkills = [
  {
    skill: "Better Auth",
    icon: <FaUserShield size={ICON_SIZE} />,
    percentage: 70,
    color: "#6366F1",
  },
  {
    skill: "Firebase Auth",
    icon: <SiFirebase size={ICON_SIZE} />,
    percentage: 75,
    color: "#FFCA28",
  },
];

const toolSkills = [
  {
    skill: "Github",
    icon: <FaGithub size={ICON_SIZE} />,
    percentage: 50,
    color: "#6b7280",
  },
  {
    skill: "VS Code",
    icon: <VscVscode size={ICON_SIZE} />,
    percentage: 70,
    color: "#007ACC",
  },
];

const additionalSkills = [
  {
    skill: "Wordpress",
    icon: <FaWordpress size={ICON_SIZE} />,
    percentage: 90,
    color: "#21759B",
  },
  {
    skill: "Elementor",
    icon: <FaElementor size={ICON_SIZE} />,
    percentage: 95,
    color: "#80B0E0",
  },
  {
    skill: "Photoshop",
    icon: <SiAdobephotoshop size={ICON_SIZE} />,
    percentage: 65,
    color: "#31A8FF",
  },
  {
    skill: "Illustrator",
    icon: <SiAdobeillustrator size={ICON_SIZE} />,
    percentage: 75,
    color: "#FF9A00",
  },
];

/* ---------- REUSABLE PIECES ---------- */

const SkillBar = ({ skill, icon, percentage, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2">
        {icon}
        {skill}
      </div>
      <p>
        <CountUp start={0} end={percentage} duration={5} enableScrollSpy />%
      </p>
    </div>
    <ProgressBar
      completed={percentage}
      bgColor={color}
      labelColor="#ffffff"
      animateOnRender
      maxCompleted={100}
      transitionDuration="4s"
      transitionTimingFunction="ease-in-out"
    />
  </div>
);

const SkillCategory = ({ title, icon, skills }) => (
  <div className="space-y-5">
    <div className="flex items-center gap-2">
      <div className="bg-primary p-2 rounded-lg text-primary-content">
        {icon}
      </div>
      <span className="text-xl font-bold">{title}</span>
    </div>
    {skills.map((item) => (
      <SkillBar key={item.skill} {...item} />
    ))}
  </div>
);

/* ---------- COMPONENT ---------- */

const Skills = () => {
  return (
    <div
      id="skills"
      className="max-w-10/12 mx-auto space-y-8 md:space-y-12 min-h-[100vh-73px]"
    >
      <div className="flex justify-center items-center gap-2">
        <span className="text-secondary">
          <FaUserGear size={30} />
        </span>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-center flex items-center gap-2">
          Technical <span className="underline text-primary">Skills</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* left column */}
        <Slide direction="left" duration={1000}>
          <div className="space-y-8">
            <SkillCategory
              title="Frontend Development"
              icon={<FaCode size={30} />}
              skills={frontEndSkills}
            />
            <SkillCategory
              title="Libraries & Validation"
              icon={<LuLibraryBig size={30} />}
              skills={librarySkills}
            />
            <SkillCategory
              title="Deploy and upload"
              icon={<IoCloudDoneSharp size={30} />}
              skills={deploymentSkills}
            />
            <SkillCategory
              title="Web app design"
              icon={<SiMaterialdesignicons size={30} />}
              skills={designSkills}
            />
          </div>
        </Slide>

        {/* right column */}
        <Slide direction="right" duration={1000}>
          <div className="space-y-8">
            <SkillCategory
              title="Backend Development"
              icon={<RiSendBackward size={30} />}
              skills={backEndSkills}
            />
            <SkillCategory
              title="Database & ORM"
              icon={<FaDatabase size={30} />}
              skills={databaseSkills}
            />
            <SkillCategory
              title="Authentication"
              icon={<RiUserSearchFill size={30} />}
              skills={authenticationSkills}
            />
            <SkillCategory
              title="Tools"
              icon={<FaTools size={30} />}
              skills={toolSkills}
            />
            <SkillCategory
              title="Additional Skills"
              icon={<FaCirclePlus size={30} />}
              skills={additionalSkills}
            />
          </div>
        </Slide>
      </div>
    </div>
  );
};

export default Skills;
