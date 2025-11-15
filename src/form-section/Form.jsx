import { useState } from "react";
import Button from "../components/ui/Button";
import Personal from "./Personal";
import Education from "./Education";
import WorkExperience from "./Work";
import Skills from "./Skills";
import Language from "./Language";
import { ListItem, ItemList } from "../components/ListItems";

function Form({
  info,
  handleNext,
  handlePrev,
  step,
  handleSave,
  currentCategory,
}) {
  const formData = {
    profile: {},
    education: [],
    work: [],
    skills: [],
    language: [],
  };

  const isNext = step < Object.keys(info).length - 1;
  const isPrev = step >= 1;

  console.log(info[currentCategory]);
  return (
    <form className="form">
      <div className="category">
        <h2>{currentCategory.toUpperCase()}</h2>
      </div>
      {step === 0 && (
        <Personal profileData={info.profile} handleSave={handleSave} />
      )}

      {step === 1 && (
        <Education education={info.education} handleSave={handleSave} useFormSection={useFormSection}/>
      )}
      {step === 2 && (
        <WorkExperience work={info.work} handleSave={handleSave} />
      )}
      {step === 3 && <Skills skills={info.skills} handleSave={handleSave} />}

      {step === 4 && (
        <Language language={info.language} handleSave={handleSave} />
      )}

      <div className="form--nav-btns">
        {isPrev && (
          <Button text="Prev" className="form-btn" handleClick={handlePrev} />
        )}
        {isNext && (
          <Button
            text="Next"
            className="form-btn"
            id="formBtn"
            handleClick={handleNext}
          />
        )}
      </div>
    </form>
  );
}

// function

function useFormSection(categoryItems, listDisplayContent, sectionHTML) {
  const newObj = sectionsObj[currentCategory];
  const [list, setList] = useState(categoryItems);
  const [currentItem, setCurrentItem] = useState(newObj);
  const [showFields, setShowFields] = useState(list.length === 0 ? true : false);

  const listItems = list.map((item) => (
    <ListItem
      children={listDisplayContent}
      key={item.id}
      onClick={() => handleEdit(item)}
    />
  ));

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...currentItem, [name]: value };
    setCurrentItem(updated);
  }

  function handleNew() {
    const newItem = { id: crypto.randomUUID(), ...currentItem };
    const updatedList = [...list, newItem];

    setList(updatedList);
    handleSave(updatedList);
    setShowFields(false);
  }
  function handleAdd() {
    setShowFields(true);
    setCurrentItem(newObj);
  }

  function handleEdit(item) {
    setCurrentItem(item);
    setShowFields(item);
  }

   function handleUpdate() {
    const updated = list.map((item) =>
      item.id === currentItem.id ? currentItem : item
    );
    setList(updated);
    handleSave(updated);
    setShowFields(false);
  }

  if (!showFields){
    content = <Button text="Add More" handleClick={handleAdd} />;
  }
  else{
    content = sectionHTML
  }

}

export default Form;
