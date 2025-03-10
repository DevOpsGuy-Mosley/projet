import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function venalValueValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const amount: string = control?.value;
    const amountValue = amount?.replace(/\s/g, "");

    const isInValid =
      Number(amountValue) < 1000000 || Number(amountValue) > 75000000;

    return isInValid ? { invalidAmountValue: true } : null;
  };
}
