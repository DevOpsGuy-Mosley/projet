import { TestBed } from "@angular/core/testing";

import { AuthService } from "./auth.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { TokenStorageService } from "&app/@core/services";
import { UserService } from "&app/@core/services/user-service";
import { CookieService } from "ngx-cookie-service";
import { RouterTestingModule } from "@angular/router/testing";
import { ApiService } from "&app/@core/services/api.service";

describe("AuthService", () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        ApiService,
        TokenStorageService,
        CookieService,
        UserService,
      ],
      imports: [HttpClientTestingModule, RouterTestingModule],
    });
    service = TestBed.inject(AuthService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
