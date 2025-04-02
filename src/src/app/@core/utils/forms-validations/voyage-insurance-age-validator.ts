import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";
import { actualAgeCalculation } from "../age-calculation";

export function voyageInsuranceAgeValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const controlValue = control.value;
    const currentAge = actualAgeCalculation(controlValue);
    if (Number(currentAge) > 80) {
      return { invalidAge: true };
    }
    return null;
  };
}
