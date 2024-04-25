import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { FC } from "react";
import { ControllerRenderProps  } from "react-hook-form";
import { DaylieFormDate } from "./DaylieUpdateForm";

const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

interface TimeSpentSelectProps {
  field: ControllerRenderProps<DaylieFormDate, "timeSpent">;
}

const TimeSpentSelect: FC<TimeSpentSelectProps> = ({ field }) => {
  return (
    <FormControl>
      <InputLabel id="demo-simple-select-label">Time Spent</InputLabel>
      <Select
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        label="Age"
        {...field}
      >
        {arr.map((i) => (
          <MenuItem key={i} value={i}>
            {i}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default TimeSpentSelect;
