import { useState } from "react";

export interface EditChild {
  CID?: string;
  BirthDate: string;
}

/**
 * manages children state for employee forms.
 * provides add/remove/update operations and form data serialization.
 */
export function useChildrenManager(initial: EditChild[] = []) {
  const [children, setChildren] = useState<EditChild[]>(initial);

  /** adds an empty child entry */
  const addChild = () => setChildren([...children, { BirthDate: "" }]);

  /** removes child at given index */
  const removeChild = (index: number) =>
    setChildren(children.filter((_, i) => i !== index));

  /** updates birthdate for child at given index */
  const updateChild = (index: number, value: string) => {
    const updated = [...children];
    updated[index] = { ...updated[index], BirthDate: value };
    setChildren(updated);
  };

  /** resets children to new array, used when opening edit dialog */
  const reset = (newChildren: EditChild[] = []) => setChildren(newChildren);

  /** appends children data to formdata for form submission */
  const appendToFormData = (formData: FormData) => {
    children.forEach((child) => {
      formData.append("ChildID", child.CID || "");
      formData.append("ChildBirthDate", child.BirthDate);
    });
  };

  return { children, addChild, removeChild, updateChild, reset, appendToFormData };
}
