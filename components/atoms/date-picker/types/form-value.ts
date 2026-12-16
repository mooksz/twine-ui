// What Form's onFormSubmit gets for a DatePicker: multiple's dates, or range's start and end date.
export type FormValue = string[] | { from: string; to: string };
