import { useState } from "react";
import Form from "./form-section/Form";
import ProfileIcon from "./assets/icons/profile.svg?react";
import EducationIcon from "./assets/icons/Education.svg?react";
import WorkIcon from "./assets/icons/work.svg?react";
import SkillsIcon from "./assets/icons/skills.svg?react";
import LanguageIcon from "./assets/icons/language.svg?react";



const icons = [
  { icon: ProfileIcon, name: "Personal" },
  { icon: EducationIcon, name: "Education" },
  { icon: WorkIcon, name: "Work" },
  { icon: SkillsIcon, name: "Skills" },
  { icon: LanguageIcon, name: "Language" },
];

function FormSection() {
  const [step, SetStep] = useState(0);
  const handleNext = () => SetStep(step + 1);
  const handlePrev = () => SetStep(step - 1);

  function handleJump(n) {
    SetStep(n);
  }

  return (
    <div className="form-section">
      <div className="icon-tray">
        <ul className="nav-icons">
          {icons.map((icon, i) => {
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
      <Form handleNext={handleNext} handlePrev={handlePrev} step={step} />
    </div>
  );
}



export default FormSection;
