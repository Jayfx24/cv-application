import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

function Personal({
  firstName,
  lastName,
  dob,
  phoneNumber,
  address,
  email,
  summary,
  onChange,
}) {
  const category = "personalInfo";

  return (
    <>
      {" "}
      <div className="form-group">
        <label htmlFor="firstName">First Name</label>
        <Input
          placeholder="John"
          id="firstName"
          onChange={onChange}
          category={category}
          value={firstName}
        />
      </div>
      <div className="form-group">
        <label htmlFor="lastName">Last Name</label>
        <Input
          placeholder="Doe"
          id="lastName"
          onChange={onChange}
          category={category}
        />
      </div>
      <div className="form-group">
        <label htmlFor="dob">Date of Birth</label>
        <Input
          type="date"
          placeholder="01/06/1980"
          id="dob"
          onChange={onChange}
          category={category}
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <Input
          type="email"
          placeholder="johndoe@top.edu"
          id="email"
          onChange={onChange}
          category={category}
        />
      </div>
      <div className="form-group">
        <label htmlFor="telephone">Phone Number</label>
        <Input
          type="tel"
          placeholder="01 66734710"
          id="telephone"
          onChange={onChange}
          category={category}
          required={false}
        />
      </div>
      <div className="form-group">
        <label htmlFor="address">Address</label>
        <Input
          placeholder="Odin city,Odin"
          id="address"
          onChange={onChange}
          category={category}
        />
      </div>
      <div className="form-group">
        <label htmlFor="summary">Personal Summary</label>
        <textarea
          name="summary"
          id="summary"
          onChange={(e) => onChange(e, category)}
          
        ></textarea>
      </div>
    </>
  );
}

export default Personal;
