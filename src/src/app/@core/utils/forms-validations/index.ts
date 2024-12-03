import { AbstractControl, FormGroup, ValidatorFn } from "@angular/forms";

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
