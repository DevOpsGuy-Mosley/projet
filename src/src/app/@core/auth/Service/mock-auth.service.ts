import { Observable, of } from "rxjs";

export class MockAuthService {
  isLoggedIn$: Observable<boolean> = of(true); // or of(false) depending on your test case

  logout() {
    // mock logout method if needed
  }
}
