import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { useState } from "react";
import { ListItem, ItemList } from "../components/ListItems";
import { SaveUpdateButton } from "../components/ui/Button";


// Separate every tool with a comma
function Skills({ skills, handleSave }) {
  const category = "skills";
  const obj = {
    name: "",
    tools: "",
  };
  const [skillList, setSkillList] = useState(skills);
  const [currentSkill, setCurrentSkill] = useState(obj);
  const [status, setStatus] = useState({
    show: skillList.length === 0 ? true : false,
    update: false,
  });
  let content;

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...currentSkill, [name]: value };
    setCurrentSkill(updated);
  }

  function handleNewSkill() {
    const newItem = { id: crypto.randomUUID(), ...currentSkill };
    const updatedList = [...skillList, newItem];

    setSkillList(updatedList);
    handleSave(updatedList, category);
    setStatus((prev) => ({
      ...prev,
      show: false,
    }));
  }

  function handleAddNew() {
    setStatus((prev) => ({
      ...prev,
      show: true,
    }));
    setCurrentSkill(obj);
  }

  function handleEdit(data) {
    setCurrentSkill(data);
    setStatus({ show: true, update: true });
  }

  function handleUpdate() {
    const updated = skillList.map((item) =>
      item.id === currentSkill.id ? currentSkill : item
    );
    setSkillList(updated);
    handleSave(updated, category);
    setStatus({ show: false, update: false });
  }

  const listItems = skillList.map((item) => (
    <ListItem
      children={item.name}
      key={item.id}
      onClick={() => handleEdit(item)}
    />
  ));

  if (!status.show) {
    content = <Button text="Add More" handleClick={handleAddNew} />;
  } else {
    content = (
      <>
        <h3>Technical Skill</h3>

        <div className="form-group">
          <label htmlFor="technical-skills"> Technical Skill </label>
          <Input
            placeholder="Developer"
            id="technical-skills"
            name="name"
            onChange={handleChange}
            value={currentSkill.name}
          />
        </div>

        <div className="form-group">
          <label htmlFor="technical-tools"> Tools </label>
          <Input
            placeholder="Vim, Git"
            id="technical-tools"
            name="tools"
            onChange={handleChange}
            value={currentSkill.tools}
          />
        </div>
        <SaveUpdateButton
          isUpdate={status.update}
          onUpdate={handleUpdate}
          onSave={handleNewSkill}
          id="skill-btn"
        />
      </>
    );
  }

  return (
    <div className="form--section skills">
      {skillList.length > 0 && <ItemList lists={listItems} />}
      {content}
    </div>
  );
}

export default Skills;
