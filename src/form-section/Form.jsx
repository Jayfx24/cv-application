import { useState } from "react";
import Button from "../components/ui/Button";
import Personal from "./Personal";
import Education from "./Education";
import WorkExperience from "./Work";
import Skills from "./Skills";

function Form({ handleNext, handlePrev, step }) {
  const formData = {
    personalInfo: {},
    education: [],
    work: [],
    skills: [],
  };

  const [info, setInfo] = useState(formData);
  const categories = ["Personal", "Education", "Work", "Skills"];
  const currentCategory = categories[step];
  const isNext = step < 3;
  const isPrev = step >= 1;

  function handleSave(items, category) {
    if (!(category in info)) return;
    setInfo((prev) => ({ ...prev, [category]: items }));
  }

   function handleChange(e,obj,setObj) {
    const { name, value } = e.target;
    const updated = { ...obj, [name]: value };
    setObj(updated);
  }
  console.log(info)

  return (
    <form className="form">
      <div className="category">
        <h2>{currentCategory}</h2>
      </div>
      {step === 0 && (
        <Personal personal={info.personalInfo} handleSave={handleSave} />
      )}

      {step === 1 && (
        <Education education={info.education} handleSave={handleSave} />
      )}
      {step === 2 && (
        <WorkExperience work={info.work} handleSave={handleSave} handleChange={handleChange} />
      )}
      {step === 3 && <Skills skills={info.skills} handleSave={handleSave} />}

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
    </form>
  );
}

// function

export default Form;
