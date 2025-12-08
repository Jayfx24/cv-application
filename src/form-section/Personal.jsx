import { useState } from "react";
import Input from "../components/ui/Input";
import Section from "../components/ui/Section";

function Personal({ profileData, handleSave }) {
  const defaultProfile = {
    jobTitle: "",
    firstName: "",
    lastName: "",
    dob: "",
    telephone: "",
    email: "",
    address: "",
    summary: "",
  };

  const [profile, setProfile] = useState(
    Object.keys(profileData).length > 0 ? profileData : defaultProfile
  );
  function onChange(e) {
    const { name, value } = e.target;
    const newData = { ...profile, [name]: value };
    setProfile(newData);
    handleSave(newData);
  }

  return (
    <Section className="form-section profile">
      {" "}
      <div className="form-group profile--job-title">
        <label htmlFor="jobTitle">Job Title <span className="input-error"></span></label>
        <Input
          placeholder="Marketing Director"
          id="jobTitle"
          onChange={onChange}
          value={profile.jobTitle}
        />
        
      </div>
      <div className="form-group">
        <label htmlFor="firstName">First Name <span className="input-error"></span></label>
        <Input
          placeholder="John"
          id="firstName"
          onChange={onChange}
          value={profile.firstName}
        />
      </div>
      <div className="form-group">
        <label htmlFor="lastName">Last Name <span className="input-error"></span></label>
        <Input
          placeholder="Doe"
          id="lastName"
          onChange={onChange}
          value={profile.lastName}
        />
      </div>
      <div className="form-group">
        <label htmlFor="dob">Date of Birth <span className="input-error"></span></label>
        <Input
          type="date"
          placeholder="01/06/1980"
          id="dob"
          onChange={onChange}
          value={profile.dob}
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email <span className="input-error"></span></label>
        <Input
          type="email"
          placeholder="johndoe@top.edu"
          id="email"
          onChange={onChange}
          value={profile.email}
        />
      </div>
      <div className="form-group">
        <label htmlFor="telephone">Phone Number <span className="input-error"></span></label>
        <Input
          type="tel"
          placeholder="01 66734710"
          id="telephone"
          onChange={onChange}
          value={profile.telephone}
          required={false}
        />
      </div>
      <div className="form-group">
        <label htmlFor="address">Address <span className="input-error"></span></label>
        <Input
          placeholder="Odin city,Odin"
          id="address"
          onChange={onChange}
          value={profile.address}
        />
      </div>
      <div className="form-group profile--summary">
        <label htmlFor="summary">Personal Summary</label>
        <textarea
          name="summary"
          id="summary"
          onChange={(e) => onChange(e)}
          value={profile.summary}
        ></textarea>
      </div>
    </Section>
  );
}

export default Personal;
