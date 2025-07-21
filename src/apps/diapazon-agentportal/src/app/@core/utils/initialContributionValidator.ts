import { AbstractControl, ValidationErrors } from "@angular/forms";

export function initialContributionValidator(
  control: AbstractControl,
): ValidationErrors | null {
  const value = Number.parseInt(control.value);

  const minInitialContribution = 1000000;
  const maxInitialContribution = 7000000;
  // Check if the value contains uppercase letters
  if (value < minInitialContribution || value > maxInitialContribution) {
    // Return validation error if uppercase letters are found
    return { hasUppercase: true };
  }

  // return undefined if the validation passes
  return undefined;
}
