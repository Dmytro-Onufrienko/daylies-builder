import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { FC } from "react";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import { ControllerRenderProps } from "react-hook-form";
import { DailyFormDate } from "./DailyUpdateForm";

const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

interface TimeSpentSelectProps {
  field: ControllerRenderProps<DailyFormDate, "timeSpent">;
}

const TimeSpentSelect: FC<TimeSpentSelectProps> = ({ field }) => {
  return (
    <FormControl>
      <InputLabel id="demo-simple-select-label">Time Spent</InputLabel>
      <Select
        defaultValue={8}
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
