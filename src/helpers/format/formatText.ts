import { formatDate } from "./formatDate";

type FormatText = (options: {
  project: string;
  date: Date;
  timeSpent: number | string;
  completed: string[];
  questions: string[];
  tommorrow: string[];
}) => string;

export const formatText: FormatText = ({
  project,
  date,
  timeSpent,
  completed,
  questions,
  tommorrow,
}) => {
  const heading: string = `<h1>${project}: ${formatDate(date)}</h1>`;
  const formatedCompleted = formatTasks(
    "Today I have done the following:",
    completed
  );
  const formatedQuestions = formatTasks(
    "Questions/blockers and other:",
    questions
  );
  const formatedTomorrow = formatTasks("Tommorrow plans:", tommorrow);

  return `
    ${heading}
    ${formatedCompleted}
    ${formatedQuestions}
    ${formatedTomorrow}
    <h3>Total time spent: ${timeSpent} Hours</h3>
  `;
};

const formatTasks = (title: string, tasks: string[]): string => {
  if (tasks.length !== 0) {
    return `
      <h3>${title}</h3>
      ${joinTasks(tasks)}
    `;
  }

  return "";
};

const joinTasks = (tasks: string[]): string => {
  return tasks
    .map((task, index) => `<p key={${index}}>${index + 1}) ${task}.</p>`)
    .join("");
};
