import { useState } from "react";
import Form from "./form-section/Form";
import ProfileIcon from "./assets/icons/profile.svg?react";
import EducationIcon from "./assets/icons/Education.svg?react";
import WorkIcon from "./assets/icons/work.svg?react";
import SkillsIcon from "./assets/icons/skills.svg?react";
import LanguageIcon from "./assets/icons/language.svg?react";
import emailIcon from "./assets/icons/email.svg?react";
import telephoneIcon from "./assets/icons/telephone.svg?react";
import locationIcon from "./assets/icons/location.svg?react";
import Section from "./components/ui/Section";
import TemplateOne from "./templates/TemplateOne";
import TemplateTwo from "./templates/TemplateTwo";
import Button from "./components/ui/Button";
import { ListItem, ItemList } from "./components/ListItems";

const navIcons = [
  { icon: ProfileIcon, name: "Personal" },
  { icon: EducationIcon, name: "Education" },
  { icon: WorkIcon, name: "Work" },
  { icon: SkillsIcon, name: "Skills" },
  { icon: LanguageIcon, name: "Language" },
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
  const [step, SetStep] = useState(0);
  const [info, setInfo] = useState({
    profile: {},
    education: [],
    work: [],
    skills: [],
    language: [],
  });
  let valid = true;
  const handleNext = () => SetStep(step + 1);
  const handlePrev = () => SetStep(step - 1);

  const categories = ["profile", "education", "work", "skills", "language"];
  const currentCategory = categories[step];

  function handleSave(items, category = currentCategory) {
    if (!(category in info)) return;
    setInfo((prev) => ({ ...prev, [category]: items }));
  }

  function handleJump(n) {
    SetStep(n);
  }

  function handleLivePreview(e) {
    const target = e.target;
    const template = document.querySelector(".template");
    template.classList.toggle("hide");
  }

  return (
    <Section className="wrapper">
      <div className="live-preview">
        <Button
          className="live-preview-btn"
          text={"Live Preview"}
          handleClick={handleLivePreview}
        />
      </div>

      <div className="form-interface">
        <Section className="form-section">
          <div className="icon-tray">
            <ul className="nav-icons">
              {navIcons.map((icon, i) => {
                const { icon: Icon, name } = icon;
                return (
                  <li className="nav-icon" key={i}>
                    <Icon
                      className="icon"
                      alt={name + " icon"}
                      onClick={() => handleJump(i)}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
          <Form
            info={info}
            handleNext={handleNext}
            handlePrev={handlePrev}
            step={step}
            handleSave={handleSave}
            currentCategory={currentCategory}
          />
        </Section>
        <Section className="display">
          {/* <TemplateOne data={sample} icons={templateIcon} /> */}
          {/* <TemplateTwo data={sample} icons={templateIcon} /> */}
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

export function useFormSection(items, listDisplay, sectionHTML) {
  const newObj = sectionsObj[currentCategory];
  const [list, setList] = useState(items);
  const [currentItem, setCurrentItem] = useState(newObj);
  const [showFields, setShowFields] = useState(list.length === 0 ? true : false);

  const listItems = list.map((item) => (
    <ListItem
      children={listDisplay}
      key={item.id}
      onClick={() => handleEdit(item)}
    />
  ));

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...currentItem, [name]: value };
    setCurrentItem(updated);
  }

  function handleNew() {
    const newItem = { id: crypto.randomUUID(), ...currentItem };
    const updatedList = [...list, newItem];

    setList(updatedList);
    handleSave(updatedList);
    setShowFields(false);
  }
  function handleAdd() {
    setShowFields(true);
    setCurrentItem(newObj);
  }

  function handleEdit(item) {
    setCurrentItem(item);
    setShowFields(item);
  }

   function handleUpdate() {
    const updated = list.map((item) =>
      item.id === currentItem.id ? currentItem : item
    );
    setList(updated);
    handleSave(updated);
    setShowFields(false);
  }

  if (!showFields){
    content = <Button text="Add More" handleClick={handleAdd} />;
  }
  else{
    content = sectionHTML
  }

}

export default CVBuilder;
