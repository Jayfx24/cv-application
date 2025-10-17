import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { useState } from "react";

function WorkExperience({work, handleSave}) {
  const [workList, setWorkList] = useState(work);
  const [addNew, setAddNew] = useState(true);
  const category = "work"
  const obj = {
    company: "",
    position: "",
    startDate: "",
    endDate: "",
  };

  let content;

  function handleChange(e) {
    const { name, value } = e.target;
    obj[name] = value;
  }

  function handleAddWork() {
    const newItem = { id: crypto.randomUUID(), ...obj };

    const updatedList = [...workList, newItem];
    setWorkList(updatedList);
    handleSave(updatedList, category);
    setAddNew(false);
  }

  function handleAddNewWorkplace() {
    setAddNew(true);
  }

  if (!addNew) {
    content = <Button text="Add More" handleClick={handleAddNewWorkplace} />;
  } else {
    content = (
      <div className="work-experience">
        <div className="form-group">
          <label htmlFor="company"> Company Name </label>
          <Input
            placeholder="Amazon"
            id="company"
              onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="position"> Position </label>
          <Input
            placeholder="Chief Information Officer"
            id="position"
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

          <div className="form-group">
            <label htmlFor="endDate"> End Date </label>
            <Input
              type="Date"
              placeholder="01/09/1991"
              id="endDate"
              onChange={handleChange}
            />
          </div>
        </div>
        <Button text="Save" id="workBtn" handleClick={handleAddWork} />
      </div>
    );
  }

  return (
    <div>
      {workList.length > 0 && <WorkLists lists={workList} />}
      <br />
      {content}
    </div>
  );
}

function WorkLists({ lists }) {
  const listItems = lists.map((item) => (
    <WorkListItem {...item} key={item.id} />
  ));

  return <ul>{listItems}</ul>;
}

function WorkListItem({ company, position, startDate, endDate }) {
  return (
    <li>
      {company}, {position}
    </li>
  );
}

export default WorkExperience;
