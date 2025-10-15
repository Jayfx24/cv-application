import { useState } from "react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Personal from "./Personal";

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

  function handleClick(e) {
    // e.preventDefault();
    console.log("working");
    SetStep(step + 1);
  }

  return (
    <form>
      {step === 0 && (
        <Personal {...info.personalInfo} onChange={handleChange} />
      )}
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
