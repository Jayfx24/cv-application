import { useState } from "react";
import Button from "../components/ui/Button";
import Personal from "./Personal";
import Education from "./Education";
import WorkExperience from "./Work";
import Skills from "./skills";


function FormSection() {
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
  const [step, SetStep] = useState(0);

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
  // console.log(info)
  function handleClick() {
    SetStep(step + 1);
  }

  return (
    <form>
      {step === 0 && (
        <Personal {...info.personalInfo} onChange={handleChange} />
      )}

      {step === 1 && <Education education={info.education} handleSave={handleSave} />}
      {step === 2 && <WorkExperience work={info.work} handleSave={handleSave} />}
      {step === 3 && <Skills skills={info.skills} handleSave={handleSave} />}
      
      
      <Button
        text="Next"
        className="form-btn"
        id="formBtn"
        handleClick={handleClick}
      />
    </form>
  );
}

// function

export default FormSection;
