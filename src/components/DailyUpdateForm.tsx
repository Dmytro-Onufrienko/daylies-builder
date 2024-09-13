import { Button, TextField } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { FC, RefObject } from "react";
import { useForm, Controller } from "react-hook-form";
import DynamicInputFields from "./DynamicInputFields";
import TimeSpentSelect from "./TimeSpentSelect";
import { formatTasks } from "../helpers/format/formatTasks";
import { formatText } from "../helpers/format/formatText";

interface DailyUpdateFormProps {
  onSubmit: (updatedEditorData: string) => void;
}

export type FormTask = { id: number; uuid: string; value: string; ref: RefObject<HTMLInputElement>; };

export type FormTasks = FormTask[];

export type DailyFormDate = {
  project: string;
  date: unknown;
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
    onSubmit(formattedText);
  };

  return (
    <form
      className="h-full flex flex-1 flex-col"
      onSubmit={formSubmit(handleSubmit)}
    >
      <div className="flex flex-col gap-4 h-full overflow-hidden">
        <div className="grid grid-cols-3 gap-4 pt-4">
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
                // @ts-expect-error-error
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={(newDate: any) =>
                  newDate && setValue("date", newDate)
                }
              />
            )}
          />
          <Controller
            name="timeSpent"
            control={control}
            defaultValue={8}
            render={({ field }) => <TimeSpentSelect field={field} />}
          />
        </div>
        <div className="py-4 rounded overflow-scroll">
          <DynamicInputFields
            title="Things done"
            // @ts-expect-error-error
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            onChange={(value: any) => setValue("completed", value)}
            onSubmit={formSubmit(handleSubmit)}
          />
          <DynamicInputFields
            title="Questions/blocker and other"
            // @ts-expect-error-error
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            onChange={(value: any) => setValue("questions", value)}
            onSubmit={formSubmit(handleSubmit)}
          />
          <DynamicInputFields
            title="Tomorrow plans"
            onChange={(value: FormTasks) => setValue("tomorrow", value)}
            onSubmit={formSubmit(handleSubmit)}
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
