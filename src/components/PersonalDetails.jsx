import Input from "./ui/Input";
import Button from "./ui/Button";

function PersonalInfo({
  firstName,
  lastName,
  dob,
  phoneNumber,
  address,
  email,
  summary,
  onChange,
}) {
  return (
    <>
      {" "}
      <div className="form-group">
        <label htmlFor="firstName">First Name</label>g
        <Input placeholder="John" id="firstName" onChange={onChange} />
      </div>
      <div className="form-group">
        <label htmlFor="lastName">Last Name</label>
        <Input placeholder="Doe" id="lastName" onChange={onChange} />
      </div>
      <div className="form-group">
        <label htmlFor="dob">Date of Birth</label>
        <Input
          type="date"
          placeholder="01/06/1980"
          id="dob"
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <Input
          type="email"
          placeholder="johndoe@top.edu"
          id="email"
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label htmlFor="telephone">Phone Number</label>
        <Input
          type="tel"
          placeholder="01 66734710"
          id="telephone"
          onChange={onChange}
          required={false}
        />
      </div>
      <div className="form-group">
        <label htmlFor="address">Address</label>
        <Input placeholder="Odin city,Odin" id="address" onChange={onChange} />
      </div>
      <div className="form-group">
        <label htmlFor="summary">Personal Summary</label>
        <textarea
          name="summary"
          id="summary"
          onChange={onChange}
          required={false}
        ></textarea>
      </div>
    </>
  );
}

export default PersonalInfo;
