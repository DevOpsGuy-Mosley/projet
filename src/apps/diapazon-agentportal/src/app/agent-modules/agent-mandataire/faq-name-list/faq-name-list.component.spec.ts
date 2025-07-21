import { ComponentFixture, TestBed } from "@angular/core/testing";

import { FaqNameListComponent } from "./faq-name-list.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { InfoserviceServiceService } from "../../services/infoservice-service.service";

describe("FaqNameListComponent", () => {
  let component: FaqNameListComponent;
  let fixture: ComponentFixture<FaqNameListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FaqNameListComponent],
      providers: [InfoserviceServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FaqNameListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
