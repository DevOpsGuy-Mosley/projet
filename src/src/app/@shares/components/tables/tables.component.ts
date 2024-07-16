import { TranslationService } from "&app/@core/utils";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";

interface Column {
  field: string;
  header: string;
}

@Component({
  selector: "app-tables",
  templateUrl: "./tables.component.html",
  styleUrls: ["./tables.component.scss"],
})
export class TablesComponent implements OnInit {
  @Input() colunms: Column[];
  @Input() data: any[];
  @Input() filterFields: string[];
  @Input() rowsSize: number;
  @Input() clickableFields: string[];

  @Output() fieldClick = new EventEmitter<{ item: any; field: string }>();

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

  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }

  ngOnInit(): void {
    this.updateFilterOptions();
  }

  onFieldClick(item: any, field: string): void {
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
            } else if (optionValues.label === "ADD_CONDITION") {
              this.buttons["addCondition"] = valueTranslate;
            } else if (optionValues.label === "CLEAR") {
              this.buttons["clear"] = valueTranslate;
            } else if (optionValues.label === "APPLY") {
              this.buttons["apply"] = valueTranslate;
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
}
