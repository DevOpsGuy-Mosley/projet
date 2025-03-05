import { MAX_AMOUNT, MIN_AMOUNT } from "&app/agent-modules/models";
import {
  AbstractControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
} from "@angular/forms";

interface StringIndexSignature {
  [key: string]: AbstractControl<unknown, unknown>;
}

export const setFormControlValidators = (
  controlNames: string[],
  validators: ValidatorFn | ValidatorFn[],
  controls: Record<
    string,
    | {
        setValidators: (validators: ValidatorFn | ValidatorFn[]) => void;
        updateValueAndValidity: () => void;
      }
    | undefined
  >,
): void => {
  controlNames.forEach((name) => {
    const control = controls[name];
    if (control) {
      control.setValidators(validators);
      control.updateValueAndValidity();
    }
  });
};

export const removeFormControlValidators = (
  controlNames: string[],
  controls: StringIndexSignature,
) => {
  controlNames.forEach((name) => {
    controls[name]?.clearValidators();
    controls[name]?.updateValueAndValidity();
  });
};

export function mapControls<T extends string>(
  formGroup: FormGroup,
  controlNames: T[],
): Record<T, any> {
  return controlNames.reduce(
    (controls, controlName) => {
      controls[controlName] = formGroup.get(controlName);
      return controls;
    },
    {} as Record<T, any>,
  );
}

/** An actor's name can't match the given regular expression */
export function venalValueValidator(value: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valueTooHigh = isVenalValueTooHigh(value);
    return valueTooHigh ? { forbiddenName: { value: control.value } } : null;
  };
}

export function isVenalValueTooHigh(value: number) {
  return value > MAX_AMOUNT.VENAL_VALUE;
}

export function isValidMarktValue(value: number) {
  return value > MIN_AMOUNT.MARKET_VALUE;
}

export function nonZeroAmountValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (Number(value) <= 0) {
      return { nonZeroAmount: true };
    }
    return null;
  };
}

export default function LetterValidator(
  control: AbstractControl,
): { [key: string]: any } | null {
  if (!control.value) return null;

  const reg = /^[a-zA-Z]+$/;
  return reg.test(control.value) ? null : { invalidSymbols: true };
}
