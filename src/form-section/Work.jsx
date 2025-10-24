import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { useState } from "react";
import { ListItem, ItemList } from "../components/ListItems";
import { SaveUpdateButton } from "../components/ui/Button";

function WorkExperience({ work, handleSave }) {
  const obj = {
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    id: "",
    roles: ["", "", ""],
  };
  const [workList, setWorkList] = useState(work);
  const [currentWork, setCurrentWork] = useState(obj);
  const [status, setStatus] = useState({
    show: workList.length === 0 ? true : false,
    update: false,
  });
  const category = "work";

  let content;

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...currentWork, [name]: value };
    setCurrentWork(updated);
  }

  function handleRoleChange(e, index) {
    const { name, value } = e.target;
    const updatedRoles = [...currentWork.roles];
    updatedRoles[index] = value;

    setCurrentWork({
      ...currentWork,
      roles: updatedRoles,
    });
  }

  function handleNewWork() {
    const newItem = { ...currentWork, id: crypto.randomUUID() };

    const updatedList = [...workList, newItem];
    setWorkList(updatedList);
    handleSave(updatedList, category);
    setStatus((prev) => ({ ...prev, show: false }));
  }

  function handleAddWork() {
    setStatus((prev) => ({ ...prev, show: true }));
    setCurrentWork(obj);
  }

  function handleEdit(item) {
    setCurrentWork(item);
    setStatus({ show: true, update: true });
  }

  function handleUpdate() {
    const updated = workList.map((item) =>
      item.id === currentWork.id ? currentWork : item
    );
    setWorkList(updated);
    handleSave(updated, category);
    setStatus({ show: false, update: false });
  }

  const listItems = workList.map((item) => (
    <ListItem
      children={item.company}
      key={item.id}
      onClick={() => handleEdit(item)}
    />
  ));

  if (!status.show) {
    content = <Button text="Add More" handleClick={handleAddWork} />;
  } else {
    content = (
      <>
        <div className="form-group">
          <label htmlFor="company"> Company Name </label>
          <Input
            placeholder="Amazon"
            id="company"
            onChange={handleChange}
            value={currentWork.company}
          />
        </div>

        <div className="form-group">
          <label htmlFor="position"> Position </label>
          <Input
            placeholder="Chief Information Officer"
            id="position"
            onChange={handleChange}
            value={currentWork.position}
          />
        </div>

        <div className="form-group">
          <label htmlFor="startDate"> Start Date </label>
          <Input
            type="Date"
            placeholder="01/09/1987"
            id="startDate"
            onChange={handleChange}
            value={currentWork.startDate}
          />

          <div className="form-group">
            <label htmlFor="endDate"> End Date </label>
            <Input
              type="Date"
              placeholder="01/09/1991"
              id="endDate"
              onChange={handleChange}
              value={currentWork.endDate}
            />
          </div>

          <div className="roles">
            <fieldset>
              <legend>Responsibilities</legend>
              <span></span>
              {currentWork.roles.map((role, index) => (
                <Input
                  key={index}
                  className="role-item"
                  value={role}
                  placeholder={`Responsibility ${index + 1}`}
                  onChange={(e) => handleRoleChange(e, index)}
                />
              ))}
            </fieldset>
          </div>
        </div>
        {/* <Button
          text={status.update ? "Update" : "Save"}
          id="workBtn"
          handleClick={status.update ? handleUpdate : handleNewWork}
        /> */}
        <SaveUpdateButton
          isUpdate={status.update}
          onUpdate={handleUpdate}
          onSave={handleNewWork}
          id="workBtn"
        />
      </>
    );
  }

  return (
    <div className="form--section work-experience">
      {workList.length > 0 && <ItemList lists={listItems} />}

      {content}
    </div>
  );
}

function WorkLists({ lists }) {
  return <ul>{lists}</ul>;
}

function WorkListItem({ company, position, startDate, endDate, onClick }) {
  return (
    <li onClick={onClick}>
      {company}, {position}
    </li>
  );
}

export default WorkExperience;
