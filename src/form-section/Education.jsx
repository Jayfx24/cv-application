import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { ListItem, ItemList } from "../components/ListItems";
import { SaveUpdateButton } from "../components/ui/Button";

function Education({ education, handleSave }) {
  const category = "education";
  const newSchool = {
    school: "",
    degree: "",
    startDate: "",
    endDate: "",
  };

  const [eduList, setEduList] = useState(education);
  const [currentEducation, setCurrentEducation] = useState(newSchool);
  const [status, setStatus] = useState({
    show: eduList.length === 0 ? true : false,
    update: false,
  });

  let content;

  const listItems = eduList.map((item) => (
    <ListItem
      children={item.school}
      key={item.id}
      onClick={() => handleEdit(item)}
    />
  ));

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...currentEducation, [name]: value };
    setCurrentEducation(updated);
  }

  function handleNewSchool() {
    const newItem = { id: crypto.randomUUID(), ...currentEducation };
    const updatedList = [...eduList, newItem];
    setEduList(updatedList);
    handleSave(updatedList, category);
    setStatus((prev) => ({ ...prev, show: false }));
  }

  function handleAddSchool() {
    setStatus((prev) => ({ ...prev, show: true }));
    setCurrentEducation(newSchool);
  }

  function handleEdit(item) {
    setCurrentEducation(item);
    setStatus({ show: true, update: true });
  }

  function handleUpdate() {
    const updated = eduList.map((item) =>
      item.id === currentEducation.id ? currentEducation : item
    );
    setEduList(updated);
    handleSave(updated, category);
    setStatus({ show: false, update: false });
  }

  if (!status.show) {
    content = <Button text="Add More" handleClick={handleAddSchool} />;
  } else {
    content = (
      <div className="education">
        <div className="form-group">
          <label htmlFor="school"> School Name </label>
          <Input
            placeholder="University of California"
            id="school"
            onChange={handleChange}
            value={currentEducation.school}
          />
        </div>

        <div className="form-group">
          <label htmlFor="degree"> Degree </label>
          <Input
            placeholder="Bsc Information"
            id="degree"
            onChange={handleChange}
            value={currentEducation.degree}
          />
        </div>

        <div className="form-group">
          <label htmlFor="startDate"> Start Date </label>
          <Input
            type="Date"
            placeholder="01/09/1987"
            id="startDate"
            onChange={handleChange}
            value={currentEducation.startDate}
          />
        </div>

        <div className="form-group">
          <label htmlFor="endDate"> End Date </label>
          <Input
            type="Date"
            placeholder="01/09/1991"
            id="endDate"
            onChange={handleChange}
            value={currentEducation.endDate}
          />
        </div>

        {/* <Button text="Save" id="educationBtn" handleClick={handleAddSchool} /> */}
        <SaveUpdateButton
          isUpdate={status.update}
          onUpdate={handleUpdate}
          onSave={handleNewSchool}
          id="educationBtn"
        />
      </div>
    );
  }

  return (
    <div>
      {eduList.length > 0 && <ItemList lists={listItems} />}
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
