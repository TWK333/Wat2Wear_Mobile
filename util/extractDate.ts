const extractDate = (date: string) => {
  return date.substring(0, date.indexOf(" ", date.indexOf(" ") + 1));
};

export default extractDate;

export function formatDateToYYYYMMDD(date: Date | string) {
  const dateObj = new Date(date);
  return dateObj.toISOString().split("T")[0]; // This gives YYYY-MM-DD
}
