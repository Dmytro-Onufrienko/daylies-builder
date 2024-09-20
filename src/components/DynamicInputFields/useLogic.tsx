import { useState, useCallback, createRef, useEffect, useRef } from "react";
import { FormTasks } from "../DailyUpdateForm";
import { v4 as uuidv4 } from "uuid";

type UseLogic = (
  { onChange, onSubmit }: { onChange: (value: FormTasks) => void; onSubmit: () => void; }
) => {
  fields: FormTasks;
  handleChange: (fieldId: string, value: string) => void;
  handleDelete: (fieldId: string) => void;
  addInput: () => void;
  handleKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void;
}

export const useLogic: UseLogic = ({ onChange, onSubmit }) => {
  const [fields, setFields] = useState<FormTasks>([
    { id: 0, uuid: uuidv4(), value: "", ref: createRef() },
  ]);
  const prevFieldCountRef = useRef(fields.length);

  useEffect(() => {
    if (fields.length > prevFieldCountRef.current) {
      const lastField = fields[fields.length - 1];
      lastField?.ref?.current?.focus();
    }
    
    prevFieldCountRef.current = fields.length;
  }, [fields]);

  const addInput = useCallback(() => {
    setFields((prevFields) => [
      ...prevFields,
      { id: prevFields.length, uuid: uuidv4(), value: "", ref: createRef() },
    ]);
  }, []);

  const handleChange = (fieldId: string, value: string) => {
    const newFields = fields.map((field) =>
      field.uuid === fieldId ? { ...field, value } : field
    );
    setFields(newFields);
    onChange(newFields);
  };

  const handleDelete = (fieldId: string) => {
    const newFields = fields.filter((field) => field.uuid !== fieldId);
    setFields(newFields);
    onChange(newFields);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" && event.ctrlKey) {
      event.preventDefault();
      onSubmit();
    } else if (event.key === "Enter") {
      event.preventDefault();
      addInput();
    }
  };

  return { fields, handleChange, handleDelete, addInput, handleKeyDown }
}
