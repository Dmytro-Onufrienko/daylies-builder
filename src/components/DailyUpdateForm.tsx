import { debounce, TextField } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { FC, RefObject, useCallback, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import DynamicInputFields from "./DynamicInputFields";
import TimeSpentSelect from "./TimeSpentSelect";
import { formatTasks } from "../helpers/format/formatTasks";
import { formatText } from "../helpers/format/formatText";

interface DailyUpdateFormProps {
  onSubmit: (updatedEditorData: string) => void;
}

export type FormTask = {
  id: number;
  uuid: string;
  value: string;
  ref: RefObject<HTMLInputElement>;
};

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
    control,
    setValue,
    watch,
    getValues,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<any>();
  const watchAllFields = watch();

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

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedHandleSubmit = useCallback(
    debounce(() => {
      handleSubmit(getValues());
    }, 500),
    []
  );

  useEffect(() => {
    debouncedHandleSubmit();
  }, [watchAllFields]);

  return (
    <form className="h-full flex flex-1 flex-col">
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
                onChange={(newDate: never) =>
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
            onChange={(value: never) => setValue("completed", value)}
          />
          <DynamicInputFields
            title="Questions/blocker and other"
            // @ts-expect-error-error
            onChange={(value: never) => setValue("questions", value)}
          />
          <DynamicInputFields
            title="Tomorrow plans"
            // @ts-expect-error-error
            onChange={(value: never) => setValue("tomorrow", value)}
          />
        </div>
      </div>
    </form>
  );
};

export default DailyUpdateForm;
