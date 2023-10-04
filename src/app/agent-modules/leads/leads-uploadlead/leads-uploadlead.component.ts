import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { LeadsUploadleadFailurepopupComponent } from '../leads-uploadlead-failurepopup/leads-uploadlead-failurepopup.component';
import { LeadsUploadleadSuccesspopupComponent } from '../leads-uploadlead-successpopup/leads-uploadlead-successpopup.component';
import {
  AddleadUploadcsvInfo,
  AddleadUploadcsvResp,
} from '&app/agent-modules/models/LeadsDS';
import { LeadsserviceService } from '&app/agent-modules/services/leadsservice.service';
import { JwtService } from '&app/@core/services/jwt-service';
import { UserModels } from '&app/@shares';

@Component({
  selector: 'app-leads-uploadlead',
  templateUrl: './leads-uploadlead.component.html',
  styleUrls: ['./leads-uploadlead.component.scss'],
  // providers: [MessageService]
})
export class LeadsUploadleadComponent implements OnInit {
  agentDtls: UserModels;
  uploadFlag: boolean;
  leadsdocname: string = 'Sélectionnez le fichier';
  leadsdoc: File;

  addleadUploadcsvInfo: AddleadUploadcsvInfo = {
    agentCode: '',
    base64CsvString: '',
  };
  addleadUploadcsvResp: AddleadUploadcsvResp;

  FGUploadLead = this.formBuilder.group({
    txtComent: new FormControl('', [Validators.required]),
  });

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private leadsservice: LeadsserviceService,
    public dialog: MatDialog,
    private jwtService: JwtService
  ) {}

  ngOnInit(): void {

  }

  getUserInfos() {
    this.jwtService.getUserInfos().subscribe((userInfo) => {
      this.agentDtls = userInfo;
    });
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
    } else {
      this.uploadFlag = false;
      confirm('Select csv file');
      this.leadsdocname = '';
    }
    if (fileext == 'csv' && this.uploadFlag == true) {
      const reader = new FileReader();
      reader.readAsDataURL(this.leadsdoc);
      reader.onload = () => {
        console.log(reader.result);
        this.addleadUploadcsvInfo.base64CsvString =
          reader.result?.toString() || '';
      };
    } else {
      this.addleadUploadcsvInfo.base64CsvString = '';
    }
  }
  btnUploadLead() {
    this.addleadUploadcsvInfo.agentCode = this.agentDtls.codedp;
    console.log(JSON.stringify(this.addleadUploadcsvInfo));
    this.leadsservice.UploadLeads(this.addleadUploadcsvInfo).subscribe({
      next: (data: AddleadUploadcsvResp) => {
        this.addleadUploadcsvResp = data;
        this.leadsservice.setfilecount(this.addleadUploadcsvResp.totalProcesd);
        this.dialog.open(LeadsUploadleadSuccesspopupComponent);
        this.dialogRef.close(LeadsUploadleadComponent);
      },
      error: () => {
        // this.ErrorMessage('error', 'Error', 'Upload Failed');
        this.dialog.open(LeadsUploadleadFailurepopupComponent);
        this.dialogRef.close(LeadsUploadleadComponent);
      },
    });
  }
}
