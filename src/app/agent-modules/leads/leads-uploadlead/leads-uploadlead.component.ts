import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { LeadsUploadleadFailurepopupComponent } from '../leads-uploadlead-failurepopup/leads-uploadlead-failurepopup.component';
import { LeadsUploadleadSuccesspopupComponent } from '../leads-uploadlead-successpopup/leads-uploadlead-successpopup.component';
import { AddleadUploadcsvInfo, AddleadUploadcsvResp } from '&app/agent-modules/models/LeadsDS';
import { LeadsserviceService } from '&app/agent-modules/services/leadsservice.service';


@Component({
  selector: 'app-leads-uploadlead',
  templateUrl: './leads-uploadlead.component.html',
  styleUrls: ['./leads-uploadlead.component.scss'],
  // providers: [MessageService]
})
export class LeadsUploadleadComponent implements OnInit {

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
  uploadFlag: boolean;
  leadsdocname: string = "Sélectionnez le fichier";
  leadsdoc: File;


  addleadUploadcsvInfo: AddleadUploadcsvInfo = {
    agentCode: '',
    base64CsvString: ''
  }
  addleadUploadcsvResp: AddleadUploadcsvResp;

  FGUploadLead = this.formBuilder.group({

    txtComent: new FormControl('', [Validators.required],),

  })

  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<any>, private leadsservice: LeadsserviceService, public dialog: MatDialog) { }

  ngOnInit(): void {
  }
  onCancel() {
    this.dialogRef.close(LeadsUploadleadComponent);
  }

  inpFileChange(event: any) {

    this.leadsdoc = event.target.files[0];

    this.leadsdocname = this.leadsdoc.name;
    let fileext = this.leadsdoc.name.split('.').pop();


    if (fileext == 'csv') {
      this.uploadFlag = true;
    }
    else {
      this.uploadFlag = false;
      confirm("Select csv file");
      this.leadsdocname = "";
    }
    if (fileext == 'csv' && this.uploadFlag == true) {
      const reader = new FileReader();
      reader.readAsDataURL(this.leadsdoc);
      reader.onload = () => {
        console.log(reader.result);
        this.addleadUploadcsvInfo.base64CsvString = reader.result?.toString() || '';

      };
    }
    else {
      this.addleadUploadcsvInfo.base64CsvString = "";

    }

  }
  btnUploadLead() {
    this.agentDtls = JSON.parse(sessionStorage.getItem('agentdetails') || '');

    this.addleadUploadcsvInfo.agentCode = this.agentDtls.codedp;
    console.log(JSON.stringify(this.addleadUploadcsvInfo));
    this.leadsservice.UploadLeads(this.addleadUploadcsvInfo).subscribe({
      next: (data: AddleadUploadcsvResp) => {
        this.addleadUploadcsvResp=data;
      
        // console.log("upload")
        // let succssmesage = this.addleadUploadcsvResp.totalProcesd + " Files Uploaded ";
        // this.showTopCenter('success', 'Success', succssmesage);

        // this.leadsservice.setAddleadUploadcsvResp(this.addleadUploadcsvResp);
        this.leadsservice.setfilecount(this.addleadUploadcsvResp.totalProcesd);
        this.dialog.open(LeadsUploadleadSuccesspopupComponent);
        this.dialogRef.close(LeadsUploadleadComponent); 
      },
      error: () => {
        // this.ErrorMessage('error', 'Error', 'Upload Failed');
        this.dialog.open(LeadsUploadleadFailurepopupComponent);
        this.dialogRef.close(LeadsUploadleadComponent);
      }
    });
  }
  // showTopCenter(severity: string = 'info', summary: string, detail: string) {
  //   this.messageService.add({ key: 'tc', severity: 'success', summary: summary, detail: detail, life: 10000 });
   
  // }
  // ErrorMessage(severity: string = 'info', summary: string, detail: string) {
  //   this.messageService.add({ key: 'tc', severity: 'error', summary: summary, detail: detail, life: 10000 });
   
  // }

}
