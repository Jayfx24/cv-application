import { useState, useEffect } from "react";

export default function useFormSection(handleSave, categoryItems, newObj) {
  const [items, setItems] = useState(categoryItems);
  const [currentItem, setCurrentItem] = useState(newObj);
  const [status, setStatus] = useState({
    show: items.length === 0 ? true : false,
    update: false,
  });
  const [error, setError] = useState({});

  // useEffect(() => {
    
  //   setItems(categoryItems);
  //   setCurrentItem(newObj);
  //   setStatus({ show: true, update: false });
  //   setError({});
  // }, [categoryItems]);

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...currentItem, [name]: value };
    setCurrentItem(updated);
  }

  function handleNew() {
    // check if all required field are filled before saving else prompt/highlight need fields

    if (checkErrors()) return;
    const newItem = { id: crypto.randomUUID(), ...currentItem };
    const updatedList = [...items, newItem];

    setItems(updatedList);
    handleSave(updatedList);
    setStatus((prev) => ({ ...prev, show: false }));
  }
  function handleAdd() {
    setStatus((prev) => ({ ...prev, show: true }));
    setCurrentItem(newObj);
  }

  function handleEdit(item) {
    setCurrentItem(item);
    setStatus({ show: true, update: true });
  }

  function handleUpdate() {
    if (checkErrors()) return;
    const updated = items.map((item) =>
      item.id === currentItem.id ? currentItem : item
    );
    setItems(updated);
    handleSave(updated);
    setStatus({ show: false, update: false });
  }
  // handle Delete
  function handleDelete(deleteItem) {
    const updated = items.filter((item) => item.id !== deleteItem.id);
    setItems(updated);
    handleSave(updated);
    setCurrentItem(newObj);
    setStatus({
      show: items.length < 1 ? true : false,
      update: false,
    });
  }

  function checkErrors() {
    let errors = {};

    Object.keys(currentItem).forEach((field) => {
      const val = currentItem[field];
      if (
        val === "" ||
        (Array.isArray(val) && val.every((item) => item === ""))
      ) {
        errors[field] = true;
        return;
      }
    });

    setError(errors);

    return Object.keys(errors).length > 0 ? true : false;
  }

  function handleShowList() {
    setStatus((prev) => ({ ...prev, show: false }));
  }

  return {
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
  };
}
