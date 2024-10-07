import { Vehicle } from "&app/agent-modules/models/InfoServiceDS";
import { AbstractControl } from "@angular/forms";
import { map, startWith } from "rxjs";

export function handleAutocompletionFilteredOptions(
  formsAbstractControl: AbstractControl,
  filterData: any[],
) {
  console.log("filterData", filterData);
  const filteredOptions = formsAbstractControl.valueChanges.pipe(
    startWith(""),
    map((value: string) => _filter(value, filterData)),
  );

  return filteredOptions;
}

export function _filter(value: string, filterData: any[]): any[] {
  console.log("value", value);
  const filterValue = value?.toLowerCase();
  return filterData.filter(
    (option) =>
      option?.make?.toLowerCase().includes(filterValue) &&
      option?.email?.toLowerCase().includes(filterValue) &&
      option?.emailID?.toLowerCase().includes(filterValue),
  );
}
