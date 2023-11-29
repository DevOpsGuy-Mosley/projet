import { Injectable } from "@angular/core";
import { FormGroup, Validators } from "@angular/forms";

@Injectable()
export class ValidateDateOfBirthService {
  handleAgeValidations(
    dateOfBirth: Date,
    form: FormGroup,
    birthDateKey: string
  ) {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    const age = today.getFullYear() - birthDate.getFullYear();
    const minAge = 18;

    if (age < minAge) {
      form?.get(birthDateKey)?.setErrors([Validators.required]);
    } else {
      form?.get(birthDateKey)?.updateValueAndValidity();
    }
  }

  dateOfBirthMax() {
    const maxDate: Date = new Date();
    const currentDate = new Date();
    maxDate.setFullYear(maxDate.getFullYear() - 18);
    return maxDate;
  }
}
