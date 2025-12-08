import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { ListItem } from "../components/ListItems";
import { SaveUpdateButton } from "../components/ui/Button";
import useFormSection from "./useFormSection";
import DisplayList from "../components/ui/DisplayList";

function Education({ education, handleSave }) {
  const newSchool = {
    school: "",
    degree: "",
    startDate: "",
    endDate: "",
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
  } = useFormSection(handleSave, education, newSchool);

  let content;

  const listItems = items.map((item) => (
    <ListItem
      className="form-section-item education-item"
      onClick={() => handleEdit(item)}
      key={item.id}
    >
      {" "}
      <span className="form-section-item-title">{item.school}</span>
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
        <div className="form-group">
          <label htmlFor="school">
            {" "}
            School Name{" "}
            {error.school && <span className="err-span">* Required</span>}{" "}
          </label>
          <Input
            placeholder="University of California"
            id="school"
            onChange={handleChange}
            value={currentItem.school}
            className={error.school ? "err-input" : ""}
          />
        </div>

        <div className="form-group">
          <label htmlFor="degree">
            {" "}
            Degree{" "}
            {error.degree && <span className="err-span">* Required</span>}
          </label>
          <Input
            placeholder="Bsc Information"
            id="degree"
            onChange={handleChange}
            value={currentItem.degree}
            className={error.degree ? "err-input" : ""}
          />
        </div>

        <div className="form-group">
          <label htmlFor="startDate">
            {" "}
            Start Date{" "}
            {error.startDate && <span className="err-span">* Required</span>}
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
        <SaveUpdateButton
          isUpdate={status.update}
          onUpdate={handleUpdate}
          onSave={handleNew}
          id="educationBtn"
        />
      </>
    );
  }

  return (
    <div className="form-section education">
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

export default Education;
