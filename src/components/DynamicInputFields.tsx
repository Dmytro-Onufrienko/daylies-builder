import { Box, TextField, IconButton, InputAdornment } from "@mui/material";
import { FC, useRef, useState } from "react";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import { v4 as uuidv4 } from "uuid";
import { FormTasks } from "./DailyUpdateForm";

interface DynamicInputFieldsProps {
  title: string;
  onChange: (value: FormTasks) => void;
}

const DynamicInputFields: FC<DynamicInputFieldsProps> = ({
  title,
  onChange,
}) => {
  const countRef = useRef(0);
  const [fields, setFields] = useState<FormTasks>([
    { id: countRef.current, uuid: uuidv4(), value: "" },
  ]);

  const addInput = () => {
    countRef.current++
    setFields((prevFields) => [
      ...prevFields,
      { id: countRef.current, uuid: uuidv4(), value: "" },
    ]);
  };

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

  return (
    <>
      <h1 className="text-xl">{title}</h1>
      <div className="flex flex-col gap-4">
        {fields.map((field) => (
          <Box key={field.id}>
            <TextField
              id={field.uuid}
              variant="outlined"
              fullWidth
              placeholder={"Type here..."}
              value={field.value}
              onChange={(event) => handleChange(field.uuid, event.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => handleDelete(field.uuid)}
                      aria-label="delete"
                      edge="end"
                      color="error"
                    >
                      <RemoveCircleOutlineIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        ))}
        <button
          type="button"
          onClick={addInput}
          className="w-fit bg-none ml-auto pr-[10px]"
        >
          <AddCircleOutlineIcon color="primary" />
        </button>
      </div>
    </>
  );
};

export default DynamicInputFields;
