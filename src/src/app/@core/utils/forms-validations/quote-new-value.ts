import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";
import { isNumberValue } from ".";

export function newValueValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const amount: string = control?.value;
    const amountValue = amount?.replace(/\s/g, "");
    const amountValueToNumber = Number(amountValue);

    if (!isNumberValue(amountValueToNumber)) {
      return { inValideNumber: true };
    }
    const isInValid = amountValueToNumber < 10000000;

    return isInValid ? { invalidNewValueAmountValue: true } : null;
  };
}
export function chargeUtileValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control?.value !== "") {
      console.log("hasvalue control?.value", control?.value);
      const value: number = Number(control?.value);
      console.log("chargeUtile validator value", value);
      if (!isNumberValue(value)) {
        return { inValideNumber: true };
      }
      const isInValid = value > 3.5;

      return isInValid ? { invalidValue: true } : null;
    }

    console.log("is null control?.value", control?.value);
    return null;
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
