import { TestBed } from "@angular/core/testing";

import { CommonToasterService } from "./common-toaster.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { TranslationService } from "&app/@core/utils";
import { ToastrModule, ToastrService } from "ngx-toastr";

describe("CommonToasterService", () => {
  let service: CommonToasterService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, ToastrModule.forRoot()],
      providers: [CommonToasterService, ToastrService, TranslationService],
    });
    service = TestBed.inject(CommonToasterService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
