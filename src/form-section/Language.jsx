import { useState } from "react";
import { SaveUpdateButton } from "../components/ui/Button";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { ListItem, ItemList } from "../components/ListItems";

function Language({ language, handleSave }) {
  const category = "language";
  const obj = {
    language: "",
    proficiency: "basic",
  };
  const [languageList, setLanguageList] = useState(language);
  const [currentLanguage, setCurrentLanguage] = useState(obj);
  const [status, setStatus] = useState({
    show: languageList.length === 0 ? true : false,
    update: false,
  });
  let content;

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...currentLanguage, [name]: value };
    setCurrentLanguage(updated);
  }

  function handleNewLanguage() {
    const newItem = { id: crypto.randomUUID(), ...currentLanguage };
    const updatedList = [...languageList, newItem];

    setLanguageList(updatedList);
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
    setCurrentLanguage(obj);
  }

  function handleEdit(data) {
    setCurrentLanguage(data);
    setStatus({ show: true, update: true });
  }

  function handleUpdate() {
    const updated = languageList.map((item) =>
      item.id === currentLanguage.id ? currentLanguage : item
    );
    setLanguageList(updated);
    handleSave(updated, category);
    setStatus({ show: false, update: false });
  }

  const listItems = languageList.map((item) => (
    <ListItem
      children={item.language}
      key={item.id}
      onClick={() => handleEdit(item)}
    />
  ));

  if (!status.show) {
    content = <Button text="Add More" handleClick={handleAddNew} />;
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
            value={currentLanguage.language}
          />
        </div>

        <div className="form-group">
          <label htmlFor="proficiency"> Proficiency </label>
          <select
            id="proficiency"
            name ="proficiency"
            onChange={handleChange}
            value={currentLanguage.proficiency}
          >
            <option value="basic">basic</option>
            <option value="intermediate">intermediate</option>
            <option value="fluent">fluent</option>
          </select>
        </div>
        <SaveUpdateButton
          isUpdate={status.update}
          onUpdate={handleUpdate}
          onSave={handleNewLanguage}
          id="language-btn"
        />
      </>
    );
  }

  return (
    <div className="form--section languages">
      {languageList.length > 0 && <ItemList lists={listItems} />}
      {content}
    </div>
  );
}


export default Language