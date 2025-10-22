import { useState } from "react";
import Button from "../components/ui/Button";
import Personal from "./Personal";
import Education from "./Education";
import WorkExperience from "./Work";
import Skills from "./skills";

function Form({ handleNext, handlePrev, step }) {
  const formDetails = {
    personalInfo: {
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
  };

  const [info, setInfo] = useState(formDetails);
  const isNext = step < 3;
  const isPrev = step >= 1;

  function handleChange(e, category) {
    const { name, value } = e.target;
    setInfo((prev) => ({
      ...prev,
      [category]: { ...prev[category], [name]: value },
    }));
  }

  function handleSave(items, category) {
    setInfo((prev) => ({ ...prev, [category]: items }));
  }

  return (
    <form>
      <div className="category">
        <h2>Personal</h2>
      </div>
      {step === 0 && (
        <Personal {...info.personalInfo} onChange={handleChange} />
      )}

      {step === 1 && (
        <Education education={info.education} handleSave={handleSave} />
      )}
      {step === 2 && (
        <WorkExperience work={info.work} handleSave={handleSave} />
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
