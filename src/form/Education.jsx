import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

// NEED TO ADD EDIT FUNCTION

function Education({ education, handleSave }) {
  const [list, setList] = useState(education);
  const [addNew, setAddNew] = useState(true);
  const category = "education";
  const newSchool = {
    school: "",
    degree: "",
    startDate: "",
    endDate: "",
  };
  let content;

  const listItems = list.map((item) => (
    <SchoolListItem {...item} key={item.id} />
  ));

  function handleChange(e) {
    const { name, value } = e.target;
    newSchool[name] = value;
  }

  function handleAddSchool() {
    const newItem = { id: crypto.randomUUID(), ...newSchool };

    const updatedList = [...list, newItem];
    setList(updatedList)
    handleSave(updatedList, category);

    setAddNew(false);
    // handleSave(list, category);
  }

  function handleAddNewSchool() {
    setAddNew(true);
  }

  if (!addNew) {
    content = <Button text="Add More" handleClick={handleAddNewSchool} />;
  } else {
    content = (
      <div className="education">
        <div className="form-group">
          <label htmlFor="school"> School Name </label>
          <Input
            placeholder="University of California"
            id="school"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="degree"> Degree </label>
          <Input
            placeholder="Bsc Information"
            id="degree"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="startDate"> Start Date </label>
          <Input
            type="Date"
            placeholder="01/09/1987"
            id="startDate"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="endDate"> End Date </label>
          <Input
            type="Date"
            placeholder="01/09/1991"
            id="endDate"
            onChange={handleChange}
          />
        </div>

        <Button text="Save" id="educationBtn" handleClick={handleAddSchool} />
      </div>
    );
  }

  return (
    <div>
      {list.length > 0 && <SchoolList lists={listItems} />}
      <br />
      {content}
    </div>
  );
}

function SchoolList({ lists }) {
  return <ul>{lists}</ul>;
}

function SchoolListItem({ school, degree, startDate, endDate }) {
  return (
    <li>
      {school}, {degree}
    </li>
  );
}

export default Education;
