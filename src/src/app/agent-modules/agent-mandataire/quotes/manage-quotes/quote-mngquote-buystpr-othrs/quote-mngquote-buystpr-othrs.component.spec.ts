import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuystprOthrsComponent } from "./quote-mngquote-buystpr-othrs.component";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MessageService } from "primeng/api";

describe("QuoteMngquoteBuystprOthrsComponent", () => {
  let component: QuoteMngquoteBuystprOthrsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprOthrsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuystprOthrsComponent],
      providers: [MessageService, UserService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprOthrsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
