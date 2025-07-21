import { TranslationService } from "&app/@core/utils";
import { handleStatus } from "&app/@core/utils/handleSatus";
import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  Output,
} from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Table } from "primeng/table";

interface Column {
  field: string;
  header: string;
}

@Component({
  selector: "app-tables",
  templateUrl: "./tables.component.html",
  styleUrls: ["./tables.component.scss"],
})
export class TablesComponent implements AfterViewInit {
  @Input() colunms: Column[];
  @Input() data: any[];
  @Input() filterFields: string[];
  @Input() rowsSize: number;
  @Input() clickableFields: string[];
  @Input() sortField: string;
  @Output() fieldClick = new EventEmitter<{ item: any; field: string }>();
  @Output() checkShowall = new EventEmitter<boolean>();
  @Output() inputSerach = new EventEmitter<boolean>();

  searchinput = "";
  isChecked = true;
  searchContractForms: FormGroup;
  filterOptions: {
    label: string;
    value: string;
  }[] = [];
  matchModeOptions: {
    label: string;
    value: string;
  }[] = [];
  buttons: {
    apply: string;
    addCondition: string;
    clear: string;
  };

  tablesOptionValues = [
    { label: "CONTAINS", value: "contains" },
    { label: "NOT_CONTAINS", value: "notContains" },
    { label: "STARTS_WITH", value: "startsWith" },
    { label: "ENDS_WITH", value: "endsWith" },
    { label: "EQUALS", value: "equals" },
    { label: "NOT_EQUALS", value: "notEquals" },
    { label: "MATCH_ALL", value: "matchAll" },
    { label: "ADD_CONDITION", value: "button" },
    { label: "CLEAR", value: "button" },
    { label: "APPLY", value: "button" },
  ];

  constructor(
    private translationService: TranslationService,
    private formBuilder: FormBuilder,
  ) {
    this.searchContractForms = this.formBuilder.group({
      searchFormControl: [""],
    });
    this.translationService.handleTranslation();
  }
  ngAfterViewInit() {
    this.updateFilterOptions();
  }

  onFieldClick(item: unknown, field: string): void {
    this.fieldClick.emit({ item, field });
  }

  isClickableField(status: string) {
    const clickableField = this.clickableFields;

    return clickableField.includes(status);
  }

  updateFilterOptions() {
    this.tablesOptionValues.forEach(
      (optionValues: { label: string; value: string }) => {
        this.translationService
          .handleTranslateMessage(optionValues.label)
          .subscribe((valueTranslate) => {
            if (optionValues.value === "matchAll") {
              this.matchModeOptions.push({
                label: valueTranslate,
                value: optionValues.value,
              });
            } else {
              this.filterOptions.push({
                label: valueTranslate,
                value: optionValues.value,
              });
            }
          });
      },
    );
  }

  onClickInputSerach() {
    this.isChecked = false;
  }

  fnInputSerach(event: Event) {
    const value = (event.target as HTMLTextAreaElement).value;
    if (value.length > 0) {
      this.searchinput = value;
      this.inputSerach.emit(true);
    }
  }

  fnCheckShowall(checked: boolean, table: Table) {
    this.isChecked = checked;
    if (checked) {
      table.reset();
      table._sortField = this.sortField;
      table._sortOrder = -1;
      this.checkShowall.emit(true);
    }
  }

  getStatusClass(status: string) {
    const { statusClassValue } = handleStatus(status);
    return statusClassValue;
  }

  isPayable(status: string): boolean {
    const isPayableStatuses = ["1", "2", "3"];

    return isPayableStatuses.includes(status);
  }

  hasBuy(status: string): string {
    return this.isPayable(status) ? "" : "buy";
  }
}
