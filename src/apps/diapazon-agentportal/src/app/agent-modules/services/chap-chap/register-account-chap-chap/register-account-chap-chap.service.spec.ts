import { TestBed } from "@angular/core/testing";

import { RegisterAccountChapChapService } from "./register-account-chap-chap.service";
import {
  HttpTestingController,
  HttpClientTestingModule,
} from "@angular/common/http/testing";

describe("RegisterAccountChapChapService", () => {
  let service: RegisterAccountChapChapService;
  let httpMock: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [RegisterAccountChapChapService],
    });
    service = TestBed.inject(RegisterAccountChapChapService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // Verify that there are no outstanding requests
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
