export const formatTasks = (tasks?: Record<string, string>): string[] => {
  if (!tasks) {
    return [];
  }
  
  const taskKeys: string[] = Object.keys(tasks);
  const sortedTaskKeys = taskKeys.sort();

  return sortedTaskKeys.map((tasksKey) => tasks[tasksKey]);
};
