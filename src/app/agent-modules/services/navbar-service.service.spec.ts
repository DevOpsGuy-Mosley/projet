import { TestBed } from "@angular/core/testing";

import { NavbarServiceService } from "./navbar-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("NavbarServiceService", () => {
  let service: NavbarServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [NavbarServiceService],
    });
    service = TestBed.inject(NavbarServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
