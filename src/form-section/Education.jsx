import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { ListItem, ItemList } from "../components/ListItems";
import { SaveUpdateButton } from "../components/ui/Button";
import useFormSection from "./useFormSection";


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
    handleChange,
    handleAdd,
    handleEdit,
    handleUpdate,
    handleNew,
    handleDelete,
  } = useFormSection(handleSave,education, newSchool);

  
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
    content = <Button text="Add More" handleClick={handleAdd} />;
  } else {
    content = (
      <>
        <div className="form-group">
          <label htmlFor="school"> School Name </label>
          <Input
            placeholder="University of California"
            id="school"
            onChange={handleChange}
            value={currentItem.school}
          />
        </div>

        <div className="form-group">
          <label htmlFor="degree"> Degree </label>
          <Input
            placeholder="Bsc Information"
            id="degree"
            onChange={handleChange}
            value={currentItem.degree}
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
        </div>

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
    <div className="form--section education">
      {items.length > 0 && <ItemList lists={listItems}  className="form-section-items education-items"/>}
     
      {content}
    </div>
  );
}

export default Education;
