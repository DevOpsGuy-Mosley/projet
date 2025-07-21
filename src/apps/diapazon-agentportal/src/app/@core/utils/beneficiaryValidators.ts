import { ValidatorFn, AbstractControl } from "@angular/forms";

export const beneficiaryValidators: ValidatorFn = () => {
  const percentMax: string = sessionStorage.getItem("percentMax") ?? "";

  return (control: AbstractControl): { [key: string]: boolean } | null => {
    const { percentageOfDistribution } = control.value;
    if (percentageOfDistribution <= parseInt(percentMax)) {
      return undefined;
    }
    return {
      beneficiaryPercentage: true,
    };
  };
};
