import { Box, TextField, IconButton, InputAdornment } from "@mui/material";
import { FC } from "react";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import { FormTasks } from "../DailyUpdateForm";
import { useLogic } from "./useLogic";

interface DynamicInputFieldsProps {
  title: string;
  onChange: (value: FormTasks) => void;
  onSubmit: () => void;
}

const DynamicInputFields: FC<DynamicInputFieldsProps> = ({
  title,
  onChange,
  onSubmit
}) => {
  const { fields, handleChange, handleDelete, addInput, handleKeyDown } = useLogic({ onChange, onSubmit });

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
              onKeyDown={handleKeyDown}
              inputRef={field.ref}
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
