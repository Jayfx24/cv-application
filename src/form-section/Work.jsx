import Input from "../components/ui/Input";
import { ListItem } from "../components/ListItems";
import DisplayList from "../components/ui/DisplayList";
import { SaveUpdateButton, Button } from "../components/ui/Button";
import useFormSection from "./useFormSection";

function WorkExperience({ work, handleSave }) {
  const newWork = {
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    roles: ["", "", ""],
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
    setCurrentItem,
    handleDelete,
    handleShowList,
  } = useFormSection(handleSave, work, newWork);

  let content;

  function handleRoleChange(e, index) {
    const value = e.target.value;
    const updatedRoles = [...currentItem.roles];
    updatedRoles[index] = value;

    setCurrentItem({
      ...currentItem,
      roles: updatedRoles,
    });
  }

  const listItems = items.map((item) => (
    <ListItem
      className="form-section-item company-item"
      onClick={() => handleEdit(item)}
      key={item.id}
    >
      {" "}
      <span className="form-section-item-title">{item.company}</span>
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
    content = (
      <Button className="add-more" text="Add More" handleClick={handleAdd} />
    );
  } else {
    content = (
      <>
        <div className="form-group">
          <label htmlFor="company">
            {" "}
            Company Name
            {error.company && <span className="err-span">* Required</span>}
          </label>
          <Input
            placeholder="Amazon"
            id="company"
            onChange={handleChange}
            value={currentItem.company}
            className={error.company ? "err-input" : ""}
          />
        </div>

        <div className="form-group">
          <label htmlFor="position">
            {" "}
            Position
            {error.position && (
              <span className="err-span">* Required</span>
            )}{" "}
          </label>
          <Input
            placeholder="Chief Information Officer"
            id="position"
            onChange={handleChange}
            value={currentItem.position}
            className={error.position ? "err-input" : ""}
          />
        </div>

        <div className="form-group">
          <label htmlFor="startDate">
            {" "}
            Start Date{" "}
            {error.startDate && (
              <span className="err-span">* Required</span>
            )}{" "}
          </label>

          <Input
            type="Date"
            placeholder="01/09/1987"
            id="startDate"
            onChange={handleChange}
            value={currentItem.startDate}
            className={error.startDate ? "err-input" : ""}
          />
        </div>

        <div className="form-group">
          <label htmlFor="endDate">
            {" "}
            End Date{" "}
            {error.endDate && <span className="err-span">* Required</span>}{" "}
          </label>
          <Input
            type="Date"
            placeholder="01/09/1991"
            id="endDate"
            onChange={handleChange}
            value={currentItem.endDate}
            className={error.endDate ? "err-input" : ""}
          />
        </div>

        <div className="roles">
          <fieldset>
            <legend>Responsibilities</legend>
            {error.roles && (
              <span className="err-span">
                Enter at least 1 role description
              </span>
            )}
            {currentItem.roles.map((role, index) => (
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

        <SaveUpdateButton
          isUpdate={status.update}
          onUpdate={handleUpdate}
          onSave={handleNew}
          id="workBtn"
        />
      </>
    );
  }

  return (
    <div className="form-section work-experience">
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

function validate(currentItem) {}

export default WorkExperience;
