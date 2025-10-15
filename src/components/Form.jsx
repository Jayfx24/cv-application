import { useState } from "react";
import PersonalInfo from "./PersonalDetails";
import Button from "./ui/Button";

function FormSection() {
  const formDetails = {
    personalInfo: {
      firstName: "",
      lastName: "",
      dob: "",
      phoneNumber: "",
      email: "",
      address: "",
      summary: "",
    },
  };

  const [info, setInfo] = useState(formDetails);

  function handleChange(e, category) {
    const {name, value} = e.target;
    setInfo((prev) => ({
      ...prev,
      [category]: { ...prev[category], [name]: value },
    }));
        
      
  }
    console.log(info.personalInfo)


  return (
    <form>
      <PersonalInfo {...info.personalInfo} onChange={handleChange} />
       <Button text="Next" className="form-btn" id="formBtn" />
    </form>
  );
}

export default FormSection;
