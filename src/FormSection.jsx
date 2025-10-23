import { useState } from "react";
import Form from "./form-section/Form";
import ProfileIcon from "./assets/icons/profile.svg?react";
import EducationIcon from "./assets/icons/Education.svg?react";
import WorkIcon from "./assets/icons/work.svg?react";
import SkillsIcon from "./assets/icons/skills.svg?react";

const icons = [
  { icon: ProfileIcon, name: "Personal" },
  { icon: EducationIcon, name: "Education" },
  { icon: WorkIcon, name: "Work" },
  { icon: SkillsIcon, name: "Skills" },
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

// const formData = {
//   personalInfo: {
//     id: 0,
//     data: {
//       firstName: "",
//       lastName: "",
//       dob: "",
//       telephone: "",
//       email: "",
//       address: "",
//       summary: "",
//     },
//   },

//   education: { id: 1, data: [] },
//   work: { id: 2, data: [] },
//   skills: { id: 3, data: [] },
// };


// MOVE PERSONAL STATE AND CREATE STATE FOR EACH SECTION
export default FormSection;
