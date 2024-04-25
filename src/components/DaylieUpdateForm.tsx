import { Button, TextField } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { FC } from "react";
import { useForm, Controller } from "react-hook-form";
import DynamicInputFields from "./DynamicInputFields";
import TimeSpentSelect from "./TimeSpentSelect";
import { formatTasks } from "../helpers/format/formatTasks";
import { formatText } from "../helpers/format/formatText";

interface DaylieUpdateFormProps {
  onSubmit: (updatedEditorData: string) => void;
}

export type FormTasks = Record<string, string>;

export type DaylieFormDate = {
  project: string;
  date: Date;
  timeSpent: number | string;
  completed: FormTasks;
  questions: FormTasks;
  tommorrow: FormTasks;
};

const DaylieUpdateForm: FC<DaylieUpdateFormProps> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit: formSubmit,
    control,
    setValue,
  } = useForm<DaylieFormDate>();

  const handleSubmit = (data: DaylieFormDate) => {
    const { completed, questions, tommorrow } = data;
    console.log(completed, questions, tommorrow);
    const formatedCompleted = formatTasks(completed);
    const formatedQuestions = formatTasks(questions);
    const formatedTomorrow = formatTasks(tommorrow);
    const formatedText = formatText({
      ...data,
      completed: formatedCompleted,
      questions: formatedQuestions,
      tommorrow: formatedTomorrow,
    });
    console.log(formatedText);
    onSubmit(formatedText);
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
        <div className="p-4 rounded bg-cream-orange">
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
            title="Tommorrow plans"
            fieldPrefix="tommorrow"
            onChange={(value: FormTasks) => setValue("tommorrow", value)}
          />
        </div>
      </div>
      <Button type="submit" variant="contained" color="primary">
        Submit
      </Button>
    </form>
  );
};

export default DaylieUpdateForm;
