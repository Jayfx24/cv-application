import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { useState } from "react";
import { ListItem, ItemList } from "../components/ListItems";
import { SaveUpdateButton } from "../components/ui/Button";
import useFormSection from "./useFormSection";

// Separate every tool with a comma
function Skills({ skills, handleSave }) {
  const obj = {
    name: "",
    tools: "",
  };
  const {
      items,
      currentItem,
      status,
      handleChange,
      handleAdd,
      handleEdit,
      handleUpdate,
      handleNew,
      handleDelete
      
    } = useFormSection(handleSave, skills, obj);
  
  let content;

 const listItems = items.map((item) => (
    <ListItem
      className="form-section-item skill-item"
      onClick={() => handleEdit(item)}
      key={item.id}
    >
      {" "}
      <span className="form-section-item-title">{item.name}</span>
      {!status.update && (
        <Button
          text="Delete"
          className="form-section-item-delete"
          handleClick={(e) => {
            e.stopPropagation();
            handleDelete(item);
          }}
        />
      )}
    </ListItem>
  ));

  if (!status.show) {
    content = <Button text="Add More" handleClick={handleAdd} />;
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
            value={currentItem.name}
          />
        </div>

        <div className="form-group">
          <label htmlFor="technical-tools"> Tools </label>
          <Input
            placeholder="Vim, Git"
            id="technical-tools"
            name="tools"
            onChange={handleChange}
            value={currentItem.tools}
          />
        </div>
        <SaveUpdateButton
          isUpdate={status.update}
          onUpdate={handleUpdate}
          onSave={handleNew}
          id="skill-btn"
        />
      </>
    );
  }

  return (
    <div className="form--section skills">
      {items.length > 0 && <ItemList lists={listItems}  className="form-section-items skill-items" />}
      {content}
    </div>
  );
}

export default Skills;
