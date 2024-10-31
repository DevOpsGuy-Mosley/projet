import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ChapChapContractsComponent } from "./chap-chap-contracts.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { TranslationService } from "&app/@core/utils";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { DatePipe } from "@angular/common";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MAT_DATE_FORMATS, DateAdapter } from "@angular/material/core";
import { TablesComponent } from "&app/@shares/components/tables/tables.component";
import { MatPaginatorModule } from "@angular/material/paginator";
import { TableModule } from "primeng/table";
import { MatSelectModule } from "@angular/material/select";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { RouterTestingModule } from "@angular/router/testing";

describe("ChapChapContractsComponent", () => {
  let component: ChapChapContractsComponent;
  let fixture: ComponentFixture<ChapChapContractsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChapChapContractsComponent, TablesComponent],
      imports: [
        MatFormFieldModule,
        MatInputModule,
        MatPaginatorModule,
        TableModule,
        FormsModule,
        BrowserAnimationsModule,
        MatSelectModule,
        MatCheckboxModule,
        MatDialogModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        MatDialogModule,
        RouterTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        TranslationService,
        AgentpoliciesServiceService,
        DatePipe,
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChapChapContractsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
