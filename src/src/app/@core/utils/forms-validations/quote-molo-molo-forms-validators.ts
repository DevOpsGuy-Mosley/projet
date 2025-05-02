import { ValidatorFn, AbstractControl, ValidationErrors } from "@angular/forms";
import { isNumberValue } from ".";

export function moloMoloContractDurationValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const contractValue = control?.value;
    const formateContractValueNumber = Number(contractValue);

    if (!isNumberValue(formateContractValueNumber)) {
      return { ContractDuration: true };
    }

    const isInValid = formateContractValueNumber < 5;

    return isInValid ? { inValideContractDuration: true } : null;
  };
}
