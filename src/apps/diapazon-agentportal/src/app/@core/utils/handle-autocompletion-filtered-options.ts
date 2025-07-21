import { CountryModel } from "&app/agent-modules/models";
import { Vehicle } from "&app/agent-modules/models/InfoServiceDS";
import { AbstractControl } from "@angular/forms";
import { map, startWith } from "rxjs";

export function handleAutocompletionFilteredOptions(
  formsAbstractControl: AbstractControl,
  filterData: Vehicle[],
) {
  const filteredOptions = formsAbstractControl.valueChanges.pipe(
    startWith(""),
    map((value: string) => _filter(value, filterData)),
  );

  return filteredOptions;
}

export function _filter(value: string, filterData: Vehicle[]): Vehicle[] {
  const filterValue = value?.toLowerCase();
  return filterData.filter((option) =>
    option?.make?.toLowerCase().includes(filterValue),
  );
}

export function handleCountriesAutocompletionFilteredOptions(
  formsAbstractControl: AbstractControl,
  filterData: CountryModel[],
) {
  const filteredOptions = formsAbstractControl.valueChanges.pipe(
    startWith(""),
    map((value: string) => _filterCountries(value, filterData)),
  );

  return filteredOptions;
}

export function _filterCountries(
  value: string,
  filterData: CountryModel[],
): CountryModel[] {
  const filterValue = value?.toLowerCase();
  return filterData.filter((option) =>
    option?.name_fr?.toLowerCase().includes(filterValue),
  );
}
