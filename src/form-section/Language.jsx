import { SaveUpdateButton } from "../components/ui/Button";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { ListItem } from "../components/ListItems";
import useFormSection from "./useFormSection";
import DisplayList from "../components/ui/DisplayList";

function Language({ language, handleSave }) {
  const obj = {
    language: "",
    proficiency: "basic",
  };
  const {
    items,
    currentItem,
    status,
    error,
    handleChange,
    handleAdd,
    handleEdit,
    handleUpdate,
    handleNew,
    handleDelete,
    handleShowList,
  } = useFormSection(handleSave, language, obj);

  let content;

  const listItems = items.map((item) => (
    <ListItem
      className="form-section-item language-item"
      onClick={() => handleEdit(item)}
      key={item.id}
    >
      {" "}
      <span className="form-section-item-title">{item.language}</span>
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
    content = <Button className="add-more" text="Add More" handleClick={handleAdd} />;
  } else {
    content = (
      <>
        {/* <h3>Technical Skill</h3> */}

        <div className="form-group">
          <label htmlFor="language">
            {" "}
            Language{" "}
            {error.language && <span className="err-span">* Required</span>}
          </label>
          <Input
            placeholder="Spanish"
            id="language"
            onChange={handleChange}
            value={currentItem.language}
            className={error.language ? "err-input" : ""}
          />
        </div>

        <div className="form-group">
          <label htmlFor="proficiency"> Proficiency </label>
          <select
            id="proficiency"
            name="proficiency"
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
    <div className="form-section languages">
      {items.length > 0 ? (
        !status.show ? (
          <DisplayList itemList={listItems} />
        ) : (
          <Button
            text="Show list"
            handleClick={handleShowList}
            className="show-list"
          />
        )
      ) : null}

      {content}
    </div>
  );
}

export default Language;
