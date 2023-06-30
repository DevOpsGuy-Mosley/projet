import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { DirectProductDtls, DMWAllProductsDetails, DMWProductCatalog } from '../models/InfoServiceDS';
import { PonctualContractCheckingDtls, PonctualContractCheckingReq, PunctualSrchDtlsResp } from '../models/PunctualpayDS';
import { PunctualpayServiceService } from '../services/punctualpay-service.service';

@Component({
  selector: 'app-punctualpay-search',
  templateUrl: './punctualpay-search.component.html',
  styleUrls: ['./punctualpay-search.component.scss']
})
export class PunctualpaySearchComponent implements OnInit {

  hideRequired: boolean = true;
  valuebank:string;
  typepdt:string;
  arrtypepdt:string[]=[];
  arrnamepdt:string[]=[];
  arrnamepdt2:string[]=[];
  pdtcode:number=0;
  productType:string;

  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: '',
  };
  dMWProductCatalog:DMWProductCatalog[]=[];

  productCatalog:DirectProductDtls={
    auto: this.dMWProductCatalog,
    saving: this.dMWProductCatalog,
    accident: this.dMWProductCatalog,
    moto: this.dMWProductCatalog,
    funeral: this.dMWProductCatalog,
    habitation: this.dMWProductCatalog
  };


  dMWAllProductsDetails: DMWAllProductsDetails;
  ponctualContractCheckingDtls:PonctualContractCheckingDtls={
    bankCode: '',
    contractNumber: '',
    isBankSouscriptionContract: false,
    productCode: 0,
    productType: ''
  }
  ponctualContractCheckingReq:PonctualContractCheckingReq={
    agentID: '',
    ponctualContractCheckingDtls: this.ponctualContractCheckingDtls
  }
  punctualSrchDtlsResp:PunctualSrchDtlsResp;

  fGpunctualPaySearch=this.formBuilder.group({
    ddnBank : new FormControl(''),
    ddnProductType : new FormControl(''),
    ddnBankName : new FormControl(''),
    ddnProductNmae: new FormControl(''),
    ddnProductNmae2:new FormControl(''),
    txtContractNo: new FormControl('')
  });

  constructor(private formBuilder: FormBuilder,private router:Router,private punctualservice:PunctualpayServiceService) { }

  ngOnInit(): void {

    this.dMWAllProductsDetails=JSON.parse(sessionStorage.getItem('bankddndtls') || '');
    this.agentDtls = JSON.parse(sessionStorage.getItem('agentdetails') || '');

    console.log("bankresponse",this.dMWAllProductsDetails);
    console.log("agentresponse",this.agentDtls);
  }

  bankNameValue(value:any){
    let bankvalue:any
    bankvalue=value;


    // let flag:boolean=true;

    this.dMWAllProductsDetails.bancaProducts.forEach(element =>{
      if(element.bankCode==bankvalue){

        this.arrtypepdt=[];
        this.arrnamepdt=[];

        this.productCatalog=element.catalog;

        if(this.productCatalog.accident.length!=0){
          this.arrtypepdt.push('ACCIDENT');
        }
       if(this.productCatalog.auto.length!=0){
          this.arrtypepdt.push('AUTO');
        }
       if(this.productCatalog.funeral.length!=0){
          this.arrtypepdt.push('FUNERAL');

        }
        if(this.productCatalog.habitation.length!=0){
          this.arrtypepdt.push('HABITATION');

        }
        if(this.productCatalog.moto.length!=0){
          this.arrtypepdt.push('MOTO');
        }
        if(this.productCatalog.saving.length!=0){
          this.arrtypepdt.push('SAVING');
        }
        console.log("1",this.productCatalog);
        console.log('array1',this.arrtypepdt);

        this.setDropdownPdt(this.fGpunctualPaySearch.value.ddnProduct)
      }


    })

  }

  typeProductValue(typpdt:any){

   this.setDropdownPdt(typpdt)

  }

  setDropdownPdt(typpdt:string){
    let pdttype:string;
    pdttype=typpdt;
    this.arrnamepdt=[];

     this.productCatalog.accident.forEach(element =>{
       if(element.category==pdttype){
         this.arrnamepdt.push(element.productName);
         this.pdtcode=element.productCode;
         sessionStorage.setItem('pdtcode',this.pdtcode.toString());
       }
     })
     this.productCatalog.auto.forEach(element =>{
       if(element.category==pdttype){
         this.arrnamepdt.push(element.productName);
         this.pdtcode=element.productCode;
         sessionStorage.setItem('pdtcode',this.pdtcode.toString());
       }
     })
     this.productCatalog.funeral.forEach(element =>{
       if(element.category==pdttype){
         this.arrnamepdt.push(element.productName);
         this.pdtcode=element.productCode;
         sessionStorage.setItem('pdtcode',this.pdtcode.toString());
       }
     })
     this.productCatalog.habitation.forEach(element =>{
       if(element.category==pdttype){
         this.arrnamepdt.push(element.productName);
         this.pdtcode=element.productCode;
         sessionStorage.setItem('pdtcode',this.pdtcode.toString());
       }
     })
     this.productCatalog.moto.forEach(element =>{
       if(element.category==pdttype){
         this.arrnamepdt.push(element.productName);
         this.pdtcode=element.productCode;
         sessionStorage.setItem('pdtcode',this.pdtcode.toString());
       }
     })
     this.productCatalog.saving.forEach(element =>{
       if(element.category==pdttype){
         this.arrnamepdt.push(element.productName);
         this.pdtcode=element.productCode;
         sessionStorage.setItem('pdtcode',this.pdtcode.toString());
       }
     })
  }

  bankContractValue(bankvalue:string){
   this.valuebank=bankvalue

   if( this.valuebank=="false"){

      if(this.dMWAllProductsDetails.directProducts.accident.length!=0){
        this.dMWAllProductsDetails.directProducts.accident.forEach(element =>{
        this.arrnamepdt2.push(element.productName);
        })
      }
      if(this.dMWAllProductsDetails.directProducts.auto.length!=0){
        this.dMWAllProductsDetails.directProducts.auto.forEach(element =>{
        this.arrnamepdt2.push(element.productName);
        })
      }
      if(this.dMWAllProductsDetails.directProducts.funeral.length!=0){
        this.dMWAllProductsDetails.directProducts.funeral.forEach(element =>{
        this.arrnamepdt2.push(element.productName);
        })
      }
      if(this.dMWAllProductsDetails.directProducts.habitation.length!=0){
        this.dMWAllProductsDetails.directProducts.habitation.forEach(element =>{
        this.arrnamepdt2.push(element.productName);
        })
      }
      if(this.dMWAllProductsDetails.directProducts.moto.length!=0){
        this.dMWAllProductsDetails.directProducts.moto.forEach(element =>{
        this.arrnamepdt2.push(element.productName);
        })
      }
      if(this.dMWAllProductsDetails.directProducts.saving.length!=0){
        this.dMWAllProductsDetails.directProducts.saving.forEach(element =>{
        this.arrnamepdt2.push(element.productName);
        })
      }
      console.log("pdtname2",this.arrnamepdt2);
   }
  }
  typeProductValue2(typpdt:string){
    this.typepdt=typpdt;
    console.log("pdt",this.typepdt)

    this.dMWAllProductsDetails.directProducts.accident.forEach(element =>{
      if(element.productName==this.typepdt){
        this.productType=element.category;
        this.pdtcode=element.productCode;
        console.log("22",this.productType);
      }
  })
  this.dMWAllProductsDetails.directProducts.auto.forEach(element =>{
    if(element.productName==this.typepdt){
      this.productType=element.category;
      this.pdtcode=element.productCode;
      console.log("22",this.productType);
    }
  })
  this.dMWAllProductsDetails.directProducts.funeral.forEach(element =>{
      if(element.productName==this.typepdt){
        this.productType=element.category;
        this.pdtcode=element.productCode;
        console.log("22",this.productType);
      }
    })
    this.dMWAllProductsDetails.directProducts.habitation.forEach(element =>{
      if(element.productName==this.typepdt){
        this.productType=element.category;
        this.pdtcode=element.productCode;
        console.log("22",this.productType);
      }
    })
    this.dMWAllProductsDetails.directProducts.moto.forEach(element =>{
      if(element.productName==this.typepdt){
        this.productType=element.category;
        this.pdtcode=element.productCode;
        console.log("22",this.productType);
      }
    })
    this.dMWAllProductsDetails.directProducts.saving.forEach(element =>{
      if(element.productName==this.typepdt){
        this.productType=element.category;
        this.pdtcode=element.productCode;
        console.log("22",this.productType);
      }
    })
  }

  fnSearch(){

    this.ponctualContractCheckingReq.agentID=this.agentDtls.codedp;
    this.ponctualContractCheckingReq.ponctualContractCheckingDtls.bankCode=this.fGpunctualPaySearch.value.ddnBankName;
    this.ponctualContractCheckingReq.ponctualContractCheckingDtls.contractNumber=this.fGpunctualPaySearch.value.txtContractNo;
    if(this.fGpunctualPaySearch.value.ddnBank=="true"){
      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.isBankSouscriptionContract=true;
      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.productType=this.fGpunctualPaySearch.value.ddnProductType;
      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.productCode=Number(sessionStorage.getItem('pdtcode'));
    }
    else if(this.fGpunctualPaySearch.value.ddnBank=="false"){
      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.isBankSouscriptionContract=false;
      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.productType=this.productType;
      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.productCode=this.pdtcode;
    }




console.log("req",JSON.stringify(this.ponctualContractCheckingReq));

    this.punctualservice.SearchContract(this.ponctualContractCheckingReq).subscribe(async (data) => {
      this.punctualSrchDtlsResp = data;
      if (this.punctualSrchDtlsResp.status) {
        console.log("resp",this.punctualSrchDtlsResp);
        this.punctualservice.setPunctualPayResponse(this.punctualSrchDtlsResp);
        this.router.navigate(['PunctualPayment/PayforThirdParty/PayforThirdPartyStepper'])
      }

    })

  }

}
