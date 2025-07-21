import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuystprEtudesComponent } from "./quote-mngquote-buystpr-etudes.component";
import { UserService } from "&app/@core/services/user-service";
import { MessageService } from "primeng/api";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("QuoteMngquoteBuystprEtudesComponent", () => {
  let component: QuoteMngquoteBuystprEtudesComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprEtudesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuystprEtudesComponent],
      providers: [MessageService, UserService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprEtudesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
