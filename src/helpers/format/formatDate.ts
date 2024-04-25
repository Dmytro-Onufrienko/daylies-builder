import { format } from "date-fns";

export const formatDate = (date: Date | number | string): string => {
  return format(new Date(date), "dd-MM-yyyy");
};
