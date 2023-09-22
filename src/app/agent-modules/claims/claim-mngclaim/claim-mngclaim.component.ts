import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { CustomerDetails, GetCustomersReq } from '../../models/AgentPoliciesDS';
import { ClaimDetails, ClaimDetailsRep, ClaimsListParam } from '../../models/InfoServiceDS';
import { CustomerServiceService } from '../../services/customer-service.service';
import { InfoserviceServiceService } from '../../services/infoservice-service.service';

@Component({
  selector: 'app-claim-mngclaim',
  templateUrl: './claim-mngclaim.component.html',
  styleUrls: ['./claim-mngclaim.component.scss'],
  providers: [MessageService]
})
export class ClaimMngclaimComponent implements OnInit {

  claimsListParam:ClaimsListParam={
    date: ''
  }
  claimDetailsRep:ClaimDetailsRep;
 
 
  agentDtls:RepresentativeAgentDto={
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: ''
  };
  claimDetails:ClaimDetails[]=[];
  searchclaimDetails: ClaimDetails[]=[];
  hideRequired:boolean=true;
  maxDate:Date;
  myFormCustomerClaims = this.formbuilder.group({
    searchFormControl: new FormControl(''),
    dateFormControl: new FormControl(''),
  });
 
  
  constructor(private router:Router,private datepipe:DatePipe,private infoservice:InfoserviceServiceService,private messageService: MessageService,private formbuilder:FormBuilder) { 

  }

  ngOnInit(): void {

    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());


    
  }
 
onView(){
  this.router.navigate(['Claims/ManageClaimsView'])
}
onInitClaim(){
  // this.router.navigate(['Claims/ManageClaimsInitiateClaimMature'])
  // this.router.navigate(['Claims/ManageClaimsInitiateClaimActive'])
}

// onInitActive(){
//   this.router.navigate(['Claims/ManageClaimsInitiateClaimActive'])
// }
  onClickSearch(value:string){


    let date: Date = this.myFormCustomerClaims.value.dateFormControl;
    this.claimsListParam.date = this.datepipe.transform(date, 'yyyy-MM-dd') || '';
console.log(this.claimsListParam.date);
   ( this.infoservice.ClaimsList(this.claimsListParam)).subscribe(async data => {
     this.claimDetailsRep = data;
     
       this.claimDetails=this.claimDetailsRep.claimDetailsList;
       console.log("hiii",this.claimDetails);
       this.searchclaimDetails = [];
       this.searchclaimDetails = this.claimDetails;

        let succssmesage = this.searchclaimDetails.length + " Records Found ";
        this.showTopCenter('success', 'Success', succssmesage);

   });
   }
  //  else if(value!="" && this.claimDetails.length==0){
  //   console.log("2");
  //   let flagfound=0;
  //   this.agentDtls=JSON.parse(sessionStorage.getItem('agentdetails') || '' );
  //   let date:Date =this.myFormCustomerClaims.value.dateFormControl;
  //   this.claimsListParam.date = this.datepipe.transform(date,'yyyy-MM-dd')||'';


  //   ( this.infoservice.ClaimsList(this.claimsListParam)).subscribe(async data => {
  //     this.claimDetailsRep = data;
  //       this.claimDetails=this.claimDetailsRep.claimDetailsList;
  //       this.claimDetails=[];
  //       this.claimDetails.forEach(element => {
       
  //         if(element.customerName.split(" ").includes(value) || element.customerEmail.split(" ").includes(value) || element.phoneNumber.split(" ").includes(value)){
           
           
  //           this.claimDetails.push(element);
  //           flagfound=1;
  //         }
          
       
  //       });
  //        let succssmesage = this.claimDetails.length + " Records Found ";
  //       this.showTopCenter('success', 'Success', succssmesage);
  //       if(flagfound==0){
  //         this.claimDetails=[];
  //       }
      
  //   });
  //  }
  //  else if(value!=""){
  //   let flagfound=0;
  //   console.log("3");
  //   //  this.queriesDetails=[];
  //     this.claimDetails.forEach(element => {
  //      console.log("hiii suru");
  //       if(element.customerName.split(" ").includes(value) || element.customerEmail.split(" ").includes(value) || element.phoneNumber.split(" ").includes(value)){
         
        
  //         this.claimDetails.push(element);
  //         flagfound=1;
  //       }
      
  //     });
  //     if(flagfound==0){
  //       this.claimDetails=[];
  //     }
  //     let succssmesage = this.claimDetails.length + " Records Found ";
  //     this.showTopCenter('success', 'Success', succssmesage);
    
  //   }
  
    
 
  
  chkShowall(chkshowall:any){
    if(chkshowall==true){
      if(this.claimDetails.length==0){
      this.agentDtls=JSON.parse(sessionStorage.getItem('agentdetails') || '' );
      this.claimsListParam.date = '';
      ( this.infoservice.ClaimsList(this.claimsListParam)).subscribe(async data => {
        this.claimDetailsRep = data;
        
          this.claimDetails=this.claimDetailsRep.claimDetailsList;
          console.log("hiii",this.claimDetails);
           let succssmesage = this.claimDetails.length + " Records Found ";
           this.showTopCenter('success', 'Success', succssmesage);
  
      });
    } 

    }
  else  if(chkshowall==false){
    this.claimDetails=[];
  }
  }
  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({ key: 'tc', severity: 'success', summary: summary, detail: detail,life:1000 });
   
  }
  
}
