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
import ResetIcon from "./assets/icons/reset.svg?react";
import DownloadIcon from "./assets/icons/download.svg?react";
import BackIcon from "./assets/icons/back.svg?react";
import PreviewIcon from "./assets/icons/preview.svg?react";
import DataIcon from "./assets/icons/data.svg?react";
import Section from "./components/ui/Section";
import TemplateOne from "./templates/TemplateOne";
import TemplateTwo from "./templates/TemplateTwo";
import Button from "./components/ui/Button";
import handleGeneratePDF from "./saveCV";
import sample from "./sample";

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

function CVBuilder() {
  const formObj = {
    profile: {
      jobTitle: "",
      firstName: "",
      lastName: "",
      dob: "",
      telephone: "",
      email: "",
      address: "",
      summary: "",
    },
    education: [],
    work: [],
    skills: [],
    language: [],
  };
  const [tempData, setTempData] = useState(true);
  const [step, setStep] = useState(0);
  const [info, setInfo] = useState(tempData ? sample : formObj);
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
    setStep(Object.keys(formObj).length  );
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

  function handleSampleData() {
    setInfo(sample);
    setTempData(true);
    setStep(0);
  }

  function handleClearForm() {
    setInfo(formObj);
    setTempData(false);
    setStep(0);
  }

  const isNext = step < Object.keys(info).length ;
  const isPrev = step >= 1;

  return (
    <Section className="wrapper">
      <header className="header">
        <div className="logo">
          <span>CV BUILDER</span>
        </div>

        <div className="action-btns">
          <Button
            className="show-view action-btn row action-btn--view"
            handleClick={handleViewChange}
            icon={view.template ? <BackIcon /> : <PreviewIcon />}
            text={view.template ? "Back to editor" : "Live preview"}
          />

          <Button
            className="sample-data action-btn row action-btn--data"
            icon={tempData ? <ResetIcon /> : <DataIcon />}
            text={tempData ? "Reset Form" : "Sample Data"}
            handleClick={tempData ? handleClearForm : handleSampleData}
          />
          <Button
            className="save-cv action-btn row action-btn--download"
            text={"Download"}
            icon={<DownloadIcon />}
            handleClick={handleGeneratePDF}
          />
        </div>
      </header>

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
            {step === Object.keys(formObj).length   && <Customize />}
            {step !== Object.keys(formObj).length   && (
              <Form
                info={info}
               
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
              <TemplateOne data={info} icons={templateIcon} />
            ) : (
              <TemplateTwo data={info} icons={templateIcon} />
            )}
          </div>
        </Section>
      </div>
    </Section>
  );
}

export default CVBuilder;
