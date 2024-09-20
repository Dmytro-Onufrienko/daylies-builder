import { formatDate } from "./formatDate";

type FormatText = (options: {
  project: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  date: unknown;
  timeSpent: number | string;
  completed: string[];
  questions: string[];
  tomorrow: string[];
}) => string;

export const formatText: FormatText = ({
  project,
  date,
  timeSpent,
  completed,
  questions,
  tomorrow,
}) => {
  const heading: string = `
    <b><h1>${project}:</h1></b>`;
  const formattedCompleted = formatTasks(
    `Today <b>(${formatDate(date as Date)})</b> I have done the following:`,
    completed
  );
  const formattedQuestions = formatTasks(
    "<b>Questions/blockers and other:</b>",
    questions
  );
  const formattedTomorrow = formatTasks("<b>Tomorrow plans:</b>", tomorrow);

  return `
    ${heading}
    ${formattedCompleted}
    ${formattedQuestions}
    <h3>Total time spent: <b>${timeSpent} Hours</b></h3>
    ${formattedTomorrow}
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
    .map(
      (task, index) =>
        `<p key={${index}}>\u200B\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0${
          index + 1
        }) ${task}.</p>`
    )
    .join("");
};
