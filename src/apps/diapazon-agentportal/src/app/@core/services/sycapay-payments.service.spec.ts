import { TestBed } from "@angular/core/testing";

import { SycapayPaymentsService } from "./sycapay-payments.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ApiService } from "./api.service";

describe("SycapayPaymentsService", () => {
  let service: SycapayPaymentsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SycapayPaymentsService, ApiService],
    });
    service = TestBed.inject(SycapayPaymentsService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
