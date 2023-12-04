import { UserModule } from "&app/@shares";
import { Injectable } from "@angular/core";
import jwt_decode from "jwt-decode";
import { CookieService } from "ngx-cookie-service";

@Injectable({
  providedIn: "root",
})
export class UserService {
  constructor(private cookieService: CookieService) {}

  decodeToken(token: string) {
    const userInfos: UserModule = jwt_decode(token);

    const user = {
      nameagent: userInfos.nameagent,
      nameid: userInfos.nameid,
      typeAgent: userInfos.typeAgent,
      codedp: userInfos.codedp,
    };

    this.cookieService.set("CURRENT_USER", JSON.stringify(user));
  }

  getUserInfos(): UserModule {
    let user = {
      active: "",
      nameagent: "",
      nameid: "",
      typeAgent: "",
      codedp: "",
    };
    const currentUser = this.cookieService.get("CURRENT_USER");

    if (currentUser) {
      user = JSON.parse(currentUser);
      return user;
    }
    return user;
  }
}
