import { useState, useEffect } from "react";
import Form from "./form-section/Form";
import ProfileIcon from "./assets/icons/profile.svg?react";
import EducationIcon from "./assets/icons/Education.svg?react";
import WorkIcon from "./assets/icons/work.svg?react";
import SkillsIcon from "./assets/icons/skills.svg?react";
import LanguageIcon from "./assets/icons/language.svg?react";
import emailIcon from "./assets/icons/email.svg?react";
import telephoneIcon from "./assets/icons/telephone.svg?react";
import locationIcon from "./assets/icons/location.svg?react";
import styleIcon from "./assets/icons/brush.svg?react";
import Section from "./components/ui/Section";
import TemplateOne from "./templates/TemplateOne";
import TemplateTwo from "./templates/TemplateTwo";
import Button from "./components/ui/Button";
import handleGeneratePDF from "./saveCV";

const navIcons = [
  { icon: ProfileIcon, name: "Personal" },
  { icon: EducationIcon, name: "Education" },
  { icon: WorkIcon, name: "Work" },
  { icon: SkillsIcon, name: "Skills" },
  { icon: LanguageIcon, name: "Language" },
  { icon: styleIcon, name: "style" },
];

const templateIcon = {
  email: emailIcon,
  telephone: telephoneIcon,
  address: locationIcon,
};

const sample = {
  profile: {
    id: "prof-001",
    jobTitle: "Front-End Developer",
    firstName: "Randy",
    lastName: "Lambert",
    dob: "1995-08-14",
    telephone: "+1 (555) 234-9876",
    email: "randy.lambert@example.com",
    address: "123 Main Street, Toronto, ON, Canada",
    summary:
      "Passionate front-end developer with 3+ years of experience building responsive web applications using React, JavaScript, and modern UI frameworks.",
  },
  education: [
    {
      id: "edu-001",
      school: "University of Waterloo",
      degree: "Bachelor of Computer Science",
      startDate: "2014-09",
      endDate: "2018-06",
    },
  ],
  work: [
    {
      id: "wrk-001",
      company: "PixelForge Studio",
      position: "Front-End Developer",
      startDate: "2021-03",
      endDate: "Present",
      roles: [
        "Developed and maintained client-facing websites using React and Tailwind CSS.",
        "Optimized website performance, improving load times by 30%.",
        "Collaborated with designers and backend developers to deliver high-quality features.",
      ],
    },
    {
      id: "wrk-002",
      company: "BlueSky Tech",
      position: "Junior Web Developer",
      startDate: "2018-09",
      endDate: "2021-02",
      roles: [
        "Built reusable UI components in vanilla JavaScript and jQuery.",
        "Integrated REST APIs and handled asynchronous data flows.",
        "Worked with the UX team to improve overall site accessibility.",
      ],
    },
  ],
  skills: [
    {
      id: "skl-001",
      name: "Frontend Development",
      tools: "React, JavaScript, Tailwind CSS, HTML5, CSS3",
    },
    {
      id: "skl-002",
      name: "Version Control",
      tools: "Git, GitHub",
    },
  ],
  language: [
    {
      id: "lang-001",
      language: "English",
      proficiency: "fluent",
    },
    {
      id: "lang-002",
      language: "French",
      proficiency: "intermediate",
    },
  ],
};

function CVBuilder() {
  const [step, setStep] = useState(0);
  const [info, setInfo] = useState({
    profile: {},
    education: [],
    work: [],
    skills: [],
    language: [],
  });
  const [templateType, setTemplateType] = useState(1);

  const [view, setView] = useState({
    template: false,
    form: true,
  });

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const categories = ["profile", "education", "work", "skills", "language"];
  const currentCategory = categories[step] ?? "";

  useEffect(() => {
    const view = window.matchMedia("(max-width: 1024px)");

    function handleView(e) {
      if (!e.matches) {
        setView(() => ({ form: true, template: true }));
        return;
      }
      setView((prev) => ({ ...prev, template: !e.matches }));
    }
    handleView(view);
    view.addEventListener("change", handleView);

    return () => view.removeEventListener("change", handleView);
  }, []);

  function handleSave(items, category = currentCategory) {
    if (!(category in info)) return;
    setInfo((prev) => ({ ...prev, [category]: items }));
  }

  function handleJump(n) {
    setStep(n);
  }

  function handleViewChange() {
    setView((prev) => ({ form: prev.template, template: prev.form }));
  }

  function handleCustomize() {
    setStep(999);
  }

  function Customize() {
    return (
      <div className="customization">
        <h2>Customize</h2>
        <div className="choose-template">
          <h3>Choose Template</h3>
          <form action="">
            <div className="style-group row">
              <input
                type="radio"
                name="template-style"
                id="template-one-style"
                onChange={() => setTemplateType(1)}
                checked={templateType === 1}
              />
              <label htmlFor="template-one-style"> Template One</label>
            </div>
            <div className="style-group row">
              <input
                type="radio"
                name="template-style"
                id="template-two-style"
                onChange={() => setTemplateType(2)}
                checked={templateType === 2}
              />
              <label htmlFor="template-two-style"> Template Two</label>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const isNext = step < Object.keys(info).length - 1;
  const isPrev = step >= 1;

  return (
    <Section className="wrapper">
      <div className="header">
        <div className="logo">
          <span>CV BUILDER</span>
        </div>

        <Button
          className="show-view"
          text={view.template ? "< Back to editor" : "Show live preview"} // state for handling current view
          handleClick={handleViewChange}
        />
        <Button
          className="save-cv"
          text={"Download"}
          handleClick={handleGeneratePDF}
        />
      </div>

      <div className="form-interface">
        {view.form && (
          <Section className="form-sections">
            <div className="icon-tray">
              <ul className="nav-icons">
                {navIcons.map((icon, i) => {
                  const { icon: Icon, name } = icon;
                  return (
                    <li
                      className={
                        step === i ? "nav-icon active-nav" : "nav-icon"
                      }
                      key={i}
                      onClick={() =>
                        name === "style" ? handleCustomize() : handleJump(i)
                      }
                    >
                      <Icon className="icon" alt={name + " icon"} />
                    </li>
                  );
                })}
              </ul>
            </div>
            {step === 999 && <Customize />}
            {step !== 999 && (
              <Form
                info={info}
                handleNext={handleNext}
                handlePrev={handlePrev}
                step={step}
                handleSave={handleSave}
                currentCategory={currentCategory}
              />
            )}

            <div className="form-nav-btns">
              {isPrev && (
                <Button
                  text="Prev"
                  className="form-section-btn form-section-btn--prev"
                  handleClick={handlePrev}
                />
              )}
              {isNext && (
                <Button
                  text="Next"
                  className="form-section-btn--next form-section-btn"
                  id="formSectionBtn"
                  handleClick={handleNext}
                />
              )}
            </div>
          </Section>
        )}

        <Section className="display">
          <div
            className={
              view.template ? "template-wrapper" : "template-wrapper hide"
            }
          >
            {templateType === 1 ? (
              <TemplateOne data={sample} icons={templateIcon} />
            ) : (
              <TemplateTwo data={sample} icons={templateIcon} />
            )}
          </div>
        </Section>
      </div>
    </Section>
  );
}

const sectionsObj = {
  education: {
    school: "",
    degree: "",
    startDate: "",
    endDate: "",
  },
};

export default CVBuilder;
