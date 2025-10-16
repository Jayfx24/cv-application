import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

function Education({ education }) {
  const [list, setList] = useState(education);
  const [addNew, setAddNew] = useState(true);
  const newSchool = {
    school: "",
    degree: "",
    startDate: "",
    endDate: "",
  };

  function handleSave(e) {
    const { name, value } = e.target;
    newSchool[name] = value;
  }

  function handleBtnSave() {
    list.length > 0
      ? setList((prev) => [...prev, newSchool])
      : setList([newSchool]);
    setAddNew(false);
  }
  console.log(list);
  const listItems = list.map((item, index) => (
    <SchoolListItem {...item} key={index} />
  ));
  let content;

  if (!addNew) {
    content = <Button text="Add More" />;
  } else {
    content = (
      <div className="education">
        <div className="form-group">
          <label htmlFor="school"> School Name </label>
          <Input
            placeholder="University of California"
            id="school"
            onChange={handleSave}
          />
        </div>

        <div className="form-group">
          <label htmlFor="degree"> Degree </label>
          <Input
            placeholder="Bsc Information"
            id="degree"
            onChange={handleSave}
          />
        </div>

        <div className="form-group">
          <label htmlFor="startDate"> Start Date </label>
          <Input
            type="Date"
            placeholder="01/09/1987"
            id="startDate"
            onChange={handleSave}
          />
        </div>

        <div className="form-group">
          <label htmlFor="endDate"> End Date </label>
          <Input
            type="Date"
            placeholder="01/09/1991"
            id="endDate"
            onChange={handleSave}
          />
        </div>

        <Button text="Save" id="educationBtn" handleClick={handleBtnSave} />
      </div>
    );
  }

  return (
    <div>
      {console.log(listItems)}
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
