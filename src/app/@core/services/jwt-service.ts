import { UserModels } from "&app/@shares";
import { Injectable } from "@angular/core";
import { BehaviorSubject, map } from "rxjs";
import jwt_decode from "jwt-decode";

@Injectable({
  providedIn: 'root',
})
export class JwtService{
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

      constructor(){}

      decodeToken(token:string){
        const userInfos:UserModels = jwt_decode(token);
        this.sujectUserInfos.next(userInfos)
     }

      getUserInfos(){
        return this.sujectUserInfos.asObservable()
        .pipe(
            map(value=>value)
        )
      }    
}