import { Inject, Injectable } from "@angular/core"

@Injectable({
    providedIn: "root"
  })

  export class FormateNumbeService{
    handleFormateCurrentNumber(value:number){
        const formatNumber = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'XOF' }).format(value)
          return formatNumber
      }

      handleFormateNumber(value:number){
        const formatNumber= new Intl.NumberFormat().format(value)
        return formatNumber
      }

   
  }
  
