import { ComponentFixture, TestBed } from "@angular/core/testing";
import { CustomerzoneEditQueryComponent } from "./customerzone-edit-query.component";
import { UserService } from "&app/@core/services/user-service";
import { QueryServiceService } from "&app/agent-modules/services/query-service.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { ToastModule } from "primeng/toast";
import { MatIconModule } from "@angular/material/icon";

describe("CustomerzoneEditQueryComponent", () => {
  let component: CustomerzoneEditQueryComponent;
  let fixture: ComponentFixture<CustomerzoneEditQueryComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerzoneEditQueryComponent],
      providers: [
        QueryServiceService,
        MessageService,
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [
        MatFormFieldModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        FormsModule,
        NoopAnimationsModule,
        ToastModule,
        MatIconModule,
        MatInputModule,
        MatSelectModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerzoneEditQueryComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    component.myFormCreateNewQuery = formBuilder.group({
      firstNameFormControl: ["", Validators.required],
      lastNameFormControl: ["", Validators.required],
      phNoFormControl: ["", Validators.required],
      emailFormControl: ["", Validators.required],
      policyNoFormContol: ["", Validators.required],
      queryFormContol: ["", Validators.required],
      slaCategory: ["", Validators.required],
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
