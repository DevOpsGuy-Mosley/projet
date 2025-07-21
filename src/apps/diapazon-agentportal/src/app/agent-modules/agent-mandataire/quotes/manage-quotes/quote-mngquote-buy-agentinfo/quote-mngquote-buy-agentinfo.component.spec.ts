import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";

import { QuoteMngquoteBuyAgentinfoComponent } from "./quote-mngquote-buy-agentinfo.component";
import { UserService } from "&app/@core/services/user-service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MatDialogModule } from "@angular/material/dialog";
import { TranslateModule } from "@ngx-translate/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { fakeUserService } from "&app/@core/utils/mocks/service.mock";
import { By } from "@angular/platform-browser";

describe("QuoteMngquoteBuyAgentinfoComponent", () => {
  let component: QuoteMngquoteBuyAgentinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAgentinfoComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAgentinfoComponent],
      providers: [{ provide: UserService, useValue: fakeUserService }],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAgentinfoComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.quoteManagerSteperForms = formBuilder.group({
      agentInfoForms: formBuilder.group({
        agentcode: ["DP-7693", Validators.required],
      }),
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call initializeForm after ngAfterViewInit", fakeAsync(() => {
    spyOn(component, "initializeForm");

    component.ngAfterViewInit(); // Call ngAfterViewInit manually
    tick(); // Simulate the timeout

    expect(component.initializeForm).toHaveBeenCalled();
  }));

  it("should patch agentcode in the form based on user info", fakeAsync(() => {
    component.ngAfterViewInit();
    tick(); // Wait for setTimeout to complete

    const agentCodeValue = component.quoteManagerSteperForms.get(
      "agentInfoForms.agentcode",
    )?.value;
    expect(agentCodeValue).toBe("DP-7693");
  }));

  it("should render the form group and input field", () => {
    const formElement = fixture.nativeElement.querySelector(
      "#agent-info-ormscustomer",
    );
    expect(formElement).toBeTruthy();

    const inputElement = formElement.querySelector(
      'input[formControlName="agentcode"]',
    );
    expect(inputElement).toBeTruthy();
    expect(inputElement.getAttribute("readonly")).toBeDefined();
    expect(inputElement.value).toBe("DP-7693");
  });

  it("should display the next button", async () => {
    await fixture.whenStable();
    const nextButton = fixture.debugElement.query(By.css("#btn-next"))
      .nativeElement as HTMLElement;

    // Check if the button text is translated correctly
    expect(nextButton.textContent.trim()).toBe("next");
    nextButton.click();
    fixture.detectChanges();
  });
});
