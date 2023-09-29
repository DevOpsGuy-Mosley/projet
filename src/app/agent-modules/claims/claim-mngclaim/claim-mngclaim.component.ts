import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import {
  ClaimDetails,
  ClaimDetailsRep,
  ClaimsListParam,
} from '../../models/InfoServiceDS';
import { InfoserviceServiceService } from '../../services/infoservice-service.service';

@Component({
  selector: 'app-claim-mngclaim',
  templateUrl: './claim-mngclaim.component.html',
  styleUrls: ['./claim-mngclaim.component.scss'],
  providers: [MessageService],
})
export class ClaimMngclaimComponent implements OnInit {
  claimsListParam: ClaimsListParam = {
    date: '',
  };
  claimDetailsRep: ClaimDetailsRep;

  claimDetails: ClaimDetails[] = [];
  searchclaimDetails: ClaimDetails[] = [];
  hideRequired: boolean = true;
  maxDate: Date;
  myFormCustomerClaims = this.formbuilder.group({
    searchFormControl: new FormControl(''),
    dateFormControl: new FormControl(''),
  });

  constructor(
    private router: Router,
    private datepipe: DatePipe,
    private infoservice: InfoserviceServiceService,
    private messageService: MessageService,
    private formbuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
  }

  onView() {
    this.router.navigate(['Claims/ManageClaimsView']);
  }
  onInitClaim() {}

  onClickSearch(value: string) {
    let date: Date = this.myFormCustomerClaims.value.dateFormControl;
    this.claimsListParam.date =
      this.datepipe.transform(date, 'yyyy-MM-dd') || '';
    this.infoservice
      .ClaimsList(this.claimsListParam)
      .subscribe(async (data) => {
        this.claimDetailsRep = data;

        this.claimDetails = this.claimDetailsRep.claimDetailsList;
        this.searchclaimDetails = [];
        this.searchclaimDetails = this.claimDetails;

        let succssmesage = this.searchclaimDetails.length + ' Records Found ';
        this.showTopCenter('success', 'Success', succssmesage);
      });
  }

  chkShowall(chkshowall: any) {
    if (chkshowall == true) {
      if (this.claimDetails.length == 0) {
        this.claimsListParam.date = '';
        this.infoservice
          .ClaimsList(this.claimsListParam)
          .subscribe(async (data) => {
            this.claimDetailsRep = data;

            this.claimDetails = this.claimDetailsRep.claimDetailsList;
            let succssmesage = this.claimDetails.length + ' Records Found ';
            this.showTopCenter('success', 'Success', succssmesage);
          });
      }
    } else if (chkshowall == false) {
      this.claimDetails = [];
    }
  }
  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({
      key: 'tc',
      severity: 'success',
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }
}
