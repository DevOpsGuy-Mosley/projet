import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteCreatingConditionsDialogComponent } from "./quote-creating-conditions-dialog.component";
import { ReactiveFormsModule } from "@angular/forms";
import { HttpClientModule } from "@angular/common/http";
import { UserService } from "&app/@core/services/user-service";
import { TranslationService } from "&app/@core/utils";
import { CustomerShareService } from "&app/@shares";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { CustomMaterialModule } from "&app/custom-material-ui/custom-material-ui.module";

describe("QuoteCreatingConditionsDialogComponent", () => {
  let component: QuoteCreatingConditionsDialogComponent;
  let fixture: ComponentFixture<QuoteCreatingConditionsDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteCreatingConditionsDialogComponent],
      imports: [ReactiveFormsModule, HttpClientModule, CustomMaterialModule],
      providers: [
        TranslationService,
        LeadsserviceService,
        UserService,
        CustomerServiceService,
        CustomerShareService,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteCreatingConditionsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
