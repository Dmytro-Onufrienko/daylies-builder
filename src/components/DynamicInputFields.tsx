import { Box, Button, TextField } from "@mui/material";
import { FC, useState } from "react";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { FormTasks } from "./DaylieUpdateForm";

interface DynamicInputFieldsProps {
  title: string;
  fieldPrefix: string;
  onChange: (value: Record<string, string>,) => void;
}

const DynamicInputFields: FC<DynamicInputFieldsProps> = ({
  title,
  fieldPrefix,
  onChange,
}) => {
  const [fields, setFields] = useState<FormTasks>({ [`${fieldPrefix}-1`]: "" });

  const addInput = () => {
    const newFieldName = `${fieldPrefix}-${Object.keys(fields).length + 1}`;
    setFields({ ...fields, [newFieldName]: "" });
  };

  const handleChange = (fieldKey: string, value: string) => {
    const newFields = { ...fields, [fieldKey]: value }
    setFields(newFields);
    onChange(newFields);
  };

  return (
    <>
      <h1 className="text-xl">{title}</h1>
      <div className="flex flex-col gap-4">
        {Object.keys(fields).map((fieldName, index) => (
          <Box key={index}>
            <TextField
              id={fieldName}
              variant="outlined"
              fullWidth
              placeholder={fieldName}
              value={fields[fieldName]}
              onChange={(event) => handleChange(fieldName, event.target.value)}
            />
          </Box>
        ))}
        <Button variant="text" onClick={addInput} sx={{ marginLeft: "auto" }}>
          <AddCircleOutlineIcon color="primary" />
        </Button>
      </div>
    </>
  );
};

export default DynamicInputFields;
