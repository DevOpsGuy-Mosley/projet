import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function newValueValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const amount: string = control?.value;
    const amountValue = amount?.replace(/\s/g, "");

    const isInValid = Number(amountValue) < 10000000;

    return isInValid ? { invalidNewValueAmountValue: true } : null;
  };
}

export function isnNewValueComparedToMarketvalueValidator(
  newvalFormControlValue: string,
  marktvalFormControlValue: string,
): boolean {
  const newvalFormControlFormatedValue = newvalFormControlValue?.replace(
    /\s/g,
    "",
  );
  const marktvalFormControlFormatedValue = marktvalFormControlValue?.replace(
    /\s/g,
    "",
  );

  return (
    Number(newvalFormControlFormatedValue) <
    Number(marktvalFormControlFormatedValue)
  );
}
