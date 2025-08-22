const extractDate = (date: string) => {
  return date.substring(0, date.indexOf(" ", date.indexOf(" ") + 1));
};

export default extractDate;
