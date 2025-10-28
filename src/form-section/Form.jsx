import { useState } from "react";
import Button from "../components/ui/Button";
import Personal from "./Personal";
import Education from "./Education";
import WorkExperience from "./Work";
import Skills from "./Skills";
import Language from "./Language";

function Form({ handleNext, handlePrev, step, hand }) {
  const formData = {
    profile: {},
    education: [],
    work: [],
    skills: [],
    language: [],
  };

  const [info, setInfo] = useState(formData);
  const categories = ["profile", "education", "work", "skills", "language"];
  const currentCategory = categories[step];
  const isNext = step < categories.length - 1;
  const isPrev = step >= 1;

  function handleSave(items, category = currentCategory) {
    if (!(category in info)) return;
    setInfo((prev) => ({ ...prev, [category]: items }));
  }
  console.log(info[currentCategory])
  return (
    <form className="form">
      <div className="category">
        <h2>{currentCategory.toUpperCase()}</h2>
      </div>
      {step === 0 && (
        <Personal profileData={info.profile} handleSave={handleSave} />
      )}

      {step === 1 && (
        <Education education={info.education} handleSave={handleSave} />
      )}
      {step === 2 && (
        <WorkExperience work={info.work} handleSave={handleSave} />
      )}
      {step === 3 && <Skills skills={info.skills} handleSave={handleSave} />}

      {step === 4 && (
        <Language language={info.language} handleSave={handleSave} />
      )}

      <div className="form--nav-btns">
        {isPrev && (
          <Button text="Prev" className="form-btn" handleClick={handlePrev} />
        )}
        {isNext && (
          <Button
            text="Next"
            className="form-btn"
            id="formBtn"
            handleClick={handleNext}
          />
        )}
      </div>
    </form>
  );
}

// function

export default Form;
