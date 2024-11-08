import { AbstractControl, ValidationErrors } from "@angular/forms";

export function trimValidator(
  control: AbstractControl,
): ValidationErrors | null {
  if (control.value && typeof control.value === "string") {
    const trimmedValue = control.value.trim();
    // Update the control value with the trimmed value
    control.setValue(trimmedValue);
  }
  return undefined;
}
