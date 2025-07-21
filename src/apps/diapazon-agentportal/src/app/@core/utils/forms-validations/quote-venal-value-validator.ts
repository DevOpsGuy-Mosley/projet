import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";
import { isNumberValue } from ".";

export function venalValueValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const amount: string = control?.value?.replace(/\s/g, "");
    const amountValue = Number(amount);

    if (!isNumberValue(amountValue)) {
      return { inValideNumber: true };
    }

    const isInValid = amountValue < 1000000 || amountValue > 75000000;
    return isInValid ? { invalidAmountValue: true } : null;
  };
}
