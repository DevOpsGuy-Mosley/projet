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
  @Output() fieldClick = new EventEmitter<{ item: any; field: string }>();
  cols: any[];

  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }

  ngOnInit(): void {}

  onFieldClick(item: any, field: string): void {
    this.fieldClick.emit({ item, field });
  }
}
