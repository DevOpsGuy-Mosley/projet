import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export const fileValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const file = control.value;
  const isDefaultFile =
    file && file.content === "" && file.doctype === 0 && file.name === "";
  return isDefaultFile ? { requiredFile: true } : null;
};
