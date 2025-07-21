import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PunctualpayStepperComponent } from "./punctualpay-stepper.component";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { PunctualpayServiceService } from "&app/agent-modules/services/punctualpay-service.service";
import { PunctualpayInfocontractComponent } from "../punctualpay-infocontract/punctualpay-infocontract.component";
import { PuntualpayPayinfoComponent } from "../puntualpay-payinfo/puntualpay-payinfo.component";
import { PuntualpaySummaryComponent } from "../puntualpay-summary/puntualpay-summary.component";
import { PuntualpayPaysummaryComponent } from "../puntualpay-paysummary/puntualpay-paysummary.component";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { TranslateModule } from "@ngx-translate/core";
import { MatStepperModule } from "@angular/material/stepper";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { MatDialogModule } from "@angular/material/dialog";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { DateAdapter } from "@angular/material/core";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("PunctualpayStepperComponent", () => {
  let component: PunctualpayStepperComponent;
  let fixture: ComponentFixture<PunctualpayStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        PunctualpayStepperComponent,
        PunctualpayInfocontractComponent,
        PuntualpayPayinfoComponent,
        PuntualpaySummaryComponent,
        PuntualpayPaysummaryComponent,
      ],
      providers: [
        DatePipe,
        CurrencyPipe,
        DateAdapter,
        InfoserviceServiceService,
        PunctualpayServiceService,
      ],
      imports: [
        MatStepperModule,
        MatButtonModule,
        HttpClientTestingModule,
        MatDialogModule,
        MatDatepickerModule,
        NoopAnimationsModule,
        TranslateModule.forRoot(),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PunctualpayStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
