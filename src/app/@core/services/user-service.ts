import { UserModels } from "&app/@shares";
import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import jwt_decode from "jwt-decode";
import { CookieService } from "ngx-cookie-service";


@Injectable({
  providedIn: 'root',
})
export class UserService{
    sujectUserInfos = new BehaviorSubject<UserModels>({
        active :"",
        codeAgency: "",
        codedp: "",
        exp: 0,
        iat: 0,
        nameagent: "",
        nameid :"",
        nbf: 0,
        nomPS: "",
        phone: "",
        typeAgent: ""
      })

      constructor( private cookieService: CookieService){}

      decodeToken(token:string){
        const userInfos:UserModels = jwt_decode(token);
        const user ={
          nameagent:userInfos.nameagent,
          nameid:userInfos.nameid,
          typeAgent:userInfos.typeAgent,
          codeAgency:userInfos.codeAgency,
          codedp:userInfos.codedp
        }
    
        this.cookieService.set('CURRENT_USER',JSON.stringify(user) )
     }

      getUserInfos(){
        return  JSON.parse(this.cookieService.get('CURRENT_USER'))
      }    
}