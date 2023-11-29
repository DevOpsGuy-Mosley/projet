import { Directive, HostListener } from "@angular/core";

@Directive({
  selector: "[appOnlyNumber]",
})
export class NumberDirective {
  @HostListener("keydown", ["$event"])
  onKeyDown(event: { which: number; keyCode: number }) {
    const charCode = event.which ? event.which : event.keyCode;
    console.log("enteredNumber", charCode);
    if (
      (charCode >= 48 && charCode <= 57) ||
      (charCode >= 96 && charCode <= 105) ||
      (charCode >= 37 && charCode <= 40) ||
      charCode == 8 ||
      charCode == 16
    ) {
      return true;
    }

    return false;
  }
}
