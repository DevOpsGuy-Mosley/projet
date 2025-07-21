import { AbstractControl, ValidatorFn } from "@angular/forms";

export function CompareDateValidator(referenceDateField: string): ValidatorFn {
  return (control: AbstractControl) => {
    const referenceDate = control.parent?.get(referenceDateField)?.value;
    const dateToCompare = control.value;

    if (!referenceDate || !dateToCompare) {
      return null;
    }

    const reference = new Date(referenceDate);
    const compare = new Date(dateToCompare);

    if (
      !(reference instanceof Date) ||
      isNaN(reference.getTime()) ||
      !(compare instanceof Date) ||
      isNaN(compare.getTime())
    ) {
      return { invalidDate: true };
    }

    return reference.getTime() <= compare.getTime()
      ? null
      : { dateInvalid: true };
  };
}
