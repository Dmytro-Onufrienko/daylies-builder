import { Button, TextField } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { FC } from "react";
import { useForm, Controller } from "react-hook-form";
import DynamicInputFields from "./DynamicInputFields";
import TimeSpentSelect from "./TimeSpentSelect";
import { formatTasks } from "../helpers/format/formatTasks";
import { formatText } from "../helpers/format/formatText";

interface DailyUpdateFormProps {
  onSubmit: (updatedEditorData: string) => void;
}

export type FormTasks = Record<string, string>;

export type DailyFormDate = {
  project: string;
  date: Date;
  timeSpent: number | string;
  completed: FormTasks;
  questions: FormTasks;
  tomorrow: FormTasks;
};

const DailyUpdateForm: FC<DailyUpdateFormProps> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit: formSubmit,
    control,
    setValue,
  } = useForm<DailyFormDate>();

  const handleSubmit = (data: DailyFormDate) => {
    const { completed, questions, tomorrow } = data;
    const formattedCompleted = formatTasks(completed);
    const formattedQuestions = formatTasks(questions);
    const formattedTomorrow = formatTasks(tomorrow);
    const formattedText = formatText({
      ...data,
      completed: formattedCompleted,
      questions: formattedQuestions,
      tomorrow: formattedTomorrow,
    });
    console.log(formattedText);
    onSubmit(formattedText);
  };

  return (
    <form onSubmit={formSubmit(handleSubmit)}>
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-4">
          <TextField
            label="Project"
            variant="outlined"
            {...register("project")}
          />
          <Controller
            name="date"
            control={control}
            defaultValue={new Date()}
            render={({ field }) => (
              <DatePicker
                {...field}
                label="Date"
                value={field.value}
                onChange={(newDate) => newDate && setValue("date", newDate)}
              />
            )}
          />
          <Controller
            name="timeSpent"
            control={control}
            defaultValue=""
            render={({ field }) => <TimeSpentSelect field={field} />}
          />
        </div>
        <div className="p-4 rounded">
          <DynamicInputFields
            title="Things done"
            fieldPrefix="completed"
            onChange={(value: FormTasks) => setValue("completed", value)}
          />
          <DynamicInputFields
            title="Questions/blocker and other"
            fieldPrefix="questions"
            onChange={(value: FormTasks) => setValue("questions", value)}
          />
          <DynamicInputFields
            title="Tomorrow plans"
            fieldPrefix="tomorrow"
            onChange={(value: FormTasks) => setValue("tomorrow", value)}
          />
        </div>
      </div>
      <div className="w-full flex justify-center">
        <Button type="submit" variant="contained" color="primary">
          Submit
        </Button>
      </div>
    </form>
  );
};

export default DailyUpdateForm;
