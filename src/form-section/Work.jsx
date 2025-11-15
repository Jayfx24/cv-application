import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { ListItem, ItemList } from "../components/ListItems";
import { SaveUpdateButton } from "../components/ui/Button";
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
    handleChange,
    handleAdd,
    handleEdit,
    handleUpdate,
    handleNew,
    setCurrentItem,
    handleDelete,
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
    content = <Button text="Add More" handleClick={handleAdd} />;
  } else {
    content = (
      <>
        <div className="form-group">
          <label htmlFor="company"> Company Name </label>
          <Input
            placeholder="Amazon"
            id="company"
            onChange={handleChange}
            value={currentItem.company}
          />
        </div>

        <div className="form-group">
          <label htmlFor="position"> Position </label>
          <Input
            placeholder="Chief Information Officer"
            id="position"
            onChange={handleChange}
            value={currentItem.position}
          />
        </div>

        <div className="form-group">
          <label htmlFor="startDate"> Start Date </label>
          <Input
            type="Date"
            placeholder="01/09/1987"
            id="startDate"
            onChange={handleChange}
            value={currentItem.startDate}
          />

          <div className="form-group">
            <label htmlFor="endDate"> End Date </label>
            <Input
              type="Date"
              placeholder="01/09/1991"
              id="endDate"
              onChange={handleChange}
              value={currentItem.endDate}
            />
          </div>

          <div className="roles">
            <fieldset>
              <legend>Responsibilities</legend>
              <span></span>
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
    <div className="form--section work-experience">
      {items.length > 0 && <ItemList lists={listItems}  className="form-section-items work-items"/>}

      {content}
    </div>
  );
}

function validate (currentItem){


}

export default WorkExperience;
