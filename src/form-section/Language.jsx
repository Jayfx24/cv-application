import { useState } from "react";
import { SaveUpdateButton } from "../components/ui/Button";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { ListItem, ItemList } from "../components/ListItems";
import useFormSection from "./useFormSection";

function Language({ language, handleSave }) {
 
  const obj = {
    language: "",
    proficiency: "basic",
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
    } = useFormSection(handleSave, language, obj);
 
  let content;



  const listItems = items.map((item) => (
    <ListItem
      children={item.language}
      key={item.id}
      onClick={() => handleEdit(item)}
    />
  ));

  if (!status.show) {
    content = <Button text="Add More" handleClick={handleAdd} />;
  } else {
    content = (
      <>
        {/* <h3>Technical Skill</h3> */}

        <div className="form-group">
          <label htmlFor="language"> Language </label>
          <Input
            placeholder="Spanish"
            id="language"
            onChange={handleChange}
            value={currentItem.language}
          />
        </div>

        <div className="form-group">
          <label htmlFor="proficiency"> Proficiency </label>
          <select
            id="proficiency"
            name ="proficiency"
            onChange={handleChange}
            value={currentItem.proficiency}
          >
            <option value="basic">basic</option>
            <option value="intermediate">intermediate</option>
            <option value="fluent">fluent</option>
          </select>
        </div>
        <SaveUpdateButton
          isUpdate={status.update}
          onUpdate={handleUpdate}
          onSave={handleNew}
          id="language-btn"
        />
      </>
    );
  }

  return (
    <div className="form--section languages">
      {items.length > 0 && <ItemList lists={listItems} />}
      {content}
    </div>
  );
}


export default Language