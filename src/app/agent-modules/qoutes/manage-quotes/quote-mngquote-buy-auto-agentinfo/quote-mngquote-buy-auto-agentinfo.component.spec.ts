import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoAgentinfoComponent } from "./quote-mngquote-buy-auto-agentinfo.component";
import { UserService } from "&app/@core/services/user-service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("QuoteMngquoteBuyAutoAgentinfoComponent", () => {
  let component: QuoteMngquoteBuyAutoAgentinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoAgentinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoAgentinfoComponent],
      providers: [UserService],
      imports: [
        NoopAnimationsModule,
        MatFormFieldModule,
        HttpClientTestingModule,
        MatInputModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoAgentinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
