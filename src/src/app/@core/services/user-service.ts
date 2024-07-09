import { UserModule } from "&app/@shares";
import { Injectable } from "@angular/core";
import jwt_decode from "jwt-decode";

@Injectable({
  providedIn: "root",
})
export class UserService {
  decodeToken(token: string) {
    const userInfos: UserModule = jwt_decode(token);
    localStorage.setItem("TOKEN", token);
    const user = {
      nameagent: userInfos.nameagent,
      nameid: userInfos.nameid,
      typeAgent: userInfos.typeAgent,
      codedp: userInfos.codedp,
      reseauPaiement: userInfos.reseauPaiement,
      numeroPaiement: userInfos.numeroPaiement,
    };

    localStorage.setItem("CURRENT_USER", JSON.stringify(user));
  }

  getUserInfos(): UserModule {
    let user: UserModule = {
      active: "",
      nameagent: "",
      nameid: "",
      typeAgent: "",
      codedp: "",
      reseauPaiement: null,
      numeroPaiement: null,
    };
    const currentUser = localStorage.getItem("CURRENT_USER");
    if (currentUser) {
      user = JSON.parse(currentUser);
      return user;
    }
    return user;
  }
}
