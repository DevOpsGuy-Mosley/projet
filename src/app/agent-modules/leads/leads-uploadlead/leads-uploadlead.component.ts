import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { LeadsUploadleadFailurepopupComponent } from "../leads-uploadlead-failurepopup/leads-uploadlead-failurepopup.component";
import { LeadsUploadleadSuccesspopupComponent } from "../leads-uploadlead-successpopup/leads-uploadlead-successpopup.component";
import {
  AddleadUploadcsvInfo,
  AddleadUploadcsvResp,
} from "&app/agent-modules/models/LeadsDS";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";

@Component({
  selector: "app-leads-uploadlead",
  templateUrl: "./leads-uploadlead.component.html",
  styleUrls: ["./leads-uploadlead.component.scss"],
})
export class LeadsUploadleadComponent implements OnInit {
  agentDtls: UserModule;
  uploadFlag: boolean;
  leadsdocname = "Sélectionnez le fichier";
  leadsdoc: File;

  addleadUploadcsvInfo: AddleadUploadcsvInfo = {
    agentCode: "",
    base64CsvString: "",
  };
  addleadUploadcsvResp: AddleadUploadcsvResp;

  FGUploadLead = this.formBuilder.group({
    txtComent: new FormControl("", [Validators.required]),
  });

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private leadsservice: LeadsserviceService,
    public dialog: MatDialog,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.agentDtls = this.userService.getUserInfos();
  }

  onCancel() {
    this.dialogRef.close(LeadsUploadleadComponent);
  }

  inpFileChange(event: Event) {
    const target = event.target as HTMLInputElement;
    const file: File = (target.files as FileList)[0];
    this.leadsdoc = file;

    this.leadsdocname = this.leadsdoc.name;
    const fileext = this.leadsdoc.name.split(".").pop();

    if (fileext === "csv") {
      this.uploadFlag = true;
    } else {
      this.uploadFlag = false;
      confirm("Select csv file");
      this.leadsdocname = "";
    }
    if (fileext === "csv" && this.uploadFlag === true) {
      const reader = new FileReader();
      reader.readAsDataURL(this.leadsdoc);
      reader.onload = () => {
        console.log(reader.result);
        this.addleadUploadcsvInfo.base64CsvString =
          reader.result?.toString() || "";
      };
    } else {
      this.addleadUploadcsvInfo.base64CsvString = "";
    }
  }
  btnUploadLead() {
    // this.addleadUploadcsvInfo.agentCode = this.agentDtls.codedp;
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
