import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PuntualpayPayinfoComponent } from "./puntualpay-payinfo.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { PunctualpayServiceService } from "&app/agent-modules/services/punctualpay-service.service";
import { CurrencyPipe } from "@angular/common";

describe("PuntualpayPayinfoComponent", () => {
  let component: PuntualpayPayinfoComponent;
  let fixture: ComponentFixture<PuntualpayPayinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PuntualpayPayinfoComponent],
      providers: [
        CurrencyPipe,
        InfoserviceServiceService,
        PunctualpayServiceService,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PuntualpayPayinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
