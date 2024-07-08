import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuystprComponent } from "./quote-mngquote-buystpr.component";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MessageService } from "primeng/api";

describe("QuoteMngquoteBuystprComponent", () => {
  let component: QuoteMngquoteBuystprComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuystprComponent],
      providers: [UserService, MessageService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
