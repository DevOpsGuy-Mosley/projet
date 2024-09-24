import { ComponentFixture, TestBed } from "@angular/core/testing";
import { CstmzoneCstmqueriesCrtqueryComponent } from "./cstmzone-cstmqueries-crtquery.component";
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
import { RouterTestingModule } from "@angular/router/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { ToastModule } from "primeng/toast";
import { MatIconModule } from "@angular/material/icon";

describe("CstmzoneCstmqueriesCrtqueryComponent", () => {
  let component: CstmzoneCstmqueriesCrtqueryComponent;
  let fixture: ComponentFixture<CstmzoneCstmqueriesCrtqueryComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmqueriesCrtqueryComponent],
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
        RouterTestingModule,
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
    fixture = TestBed.createComponent(CstmzoneCstmqueriesCrtqueryComponent);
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
