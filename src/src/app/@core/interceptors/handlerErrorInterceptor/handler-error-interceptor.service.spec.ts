import { TestBed } from "@angular/core/testing";

import { HandlerErrorInterceptorService } from "./handler-error-interceptor.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ToastrModule, ToastrService } from "ngx-toastr";
import { AuthService } from "&app/@core/auth/Service/auth.service";

describe("HandlerErrorInterceptorService", () => {
  let service: HandlerErrorInterceptorService;
  const toastrService = jasmine.createSpyObj<ToastrService>("ToasterService", [
    "error",
    "success",
    "warning",
  ]);
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, ToastrModule.forRoot()],
      providers: [
        HandlerErrorInterceptorService,
        { provide: AuthService, useValue: {} },
        { provide: ToastrService, useValue: toastrService },
      ],
    });
    service = TestBed.inject(HandlerErrorInterceptorService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
