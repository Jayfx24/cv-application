import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { useState } from "react";

// Separate every tool with a comma
function Skills({ skills, handleSave }) {
  const [skill, setSkill] = useState(skills);
  const [addNew, setAddNew] = useState(true);
const category = "skills"

  const obj = {
    name: "",
    tools: "",
  };

  let content;

  //   needs to be refactored
  function handleChange(e) {
    const { name, value } = e.target;
    obj[name] = value;
  }

  function handleAddSkill() {
    const newItem = { id: crypto.randomUUID(), ...obj };
    const updatedList = [...skill, newItem];

    setSkill(updatedList);
    handleSave(updatedList, category);
    setAddNew(false);
  }

  function handleAddNew() {
    setAddNew(true);
  }

  if (!addNew) {
    content = <Button text="Add More" handleClick={handleAddNew} />;
  } else {
    content = (
      <div className="skills">
        {/* <h2>Technical Skill</h2> */}

        <div className="form-group">
          <label htmlFor="technicalSkills"> Technical Skill </label>
          <Input
            placeholder="Developer"
            id="technicalSkills"
            name="name"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="technicalTools"> Tools </label>
          <Input
            placeholder="Vim, Git"
            id="technicalTools"
            name="tools"
            onChange={handleChange}
          />
        </div>
        <Button text="Save" id="skillsBtn" handleClick={handleAddSkill} />
      </div>
    );
  }

  return (
    <div className="">
      {skill.length > 0 && <SkillItems lists={skill} />}
      {content}
    </div>
  );
}

function SkillItems({ lists }) {
    console.log(lists)
  const listItems = lists.map((item) => <SkillItem text={item.name} key={item.id} />);

  return <ul>{listItems}</ul>;
}

function SkillItem({ className, text }) {
  return <li className={className}>{text}</li>;
}

export default Skills;
