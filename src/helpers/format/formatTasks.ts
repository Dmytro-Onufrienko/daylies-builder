import { FormTasks } from "../../components/DailyUpdateForm";

export const formatTasks = (tasks?: FormTasks): string[] => {
  if (!tasks) {
    return [];
  }

  const sortedTasks = tasks.sort((a, b) => a.id - b.id);

  return sortedTasks.map((task) => task.value);
};
