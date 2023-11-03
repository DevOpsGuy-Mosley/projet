import { CustomerDetails } from '&app/agent-modules/models/AgentPoliciesDS';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  Inject,
  OnChanges,
  OnInit,
  SimpleChanges,
  TrackByFunction,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatAutocomplete } from '@angular/material/autocomplete';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Observable, map, startWith } from 'rxjs';

@Component({
  selector: 'app-customer-transfer',
  templateUrl: './customer-transfer.component.html',
  styleUrls: ['./customer-transfer.component.scss'],
})
export class CustomerTransferComponent implements OnInit  {
  customerTransferForm: FormGroup;
  agentData: any[] = ['One', 'Two', 'Three'];
  filteredOptions: Observable<any[]>

  value=["sz"]
  constructor(
    private cdref: ChangeDetectorRef ,
    private formBuilder: FormBuilder,
    private customerService:CustomerServiceService,
    private agentService: AgentpoliciesServiceService,
    public dialogRef: MatDialogRef<any>,
    @Inject(MAT_DIALOG_DATA) public data:CustomerDetails
  ) {
    this.handleForm();
  }

  ngOnInit() {

    this.getAgents();
    this.handleAgentSearch();
  }

  handleAgentSearch() {
    console.log("handleAgentSearch")
    this.filteredOptions = this.customerTransferForm!.get('agentCode')!
      .valueChanges.pipe(
        startWith(''),
        map((value) => {
          return this._filter(value);
        })
      );
  }

  getAgents() {
    this.agentService.getAgents().subscribe((data) => {
      console.log('agent data', data);
      this.agentData = data;
    });
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    const result = this.agentData.filter((option) =>
      option.toLowerCase().includes(filterValue)
    );
    return result;
  }

  onCancel() {
    this.dialogRef.close(CustomerTransferComponent);
  }

  handleChecked(value: any) {
    console.log('value', value);
  }

  handleSubmit() {
    const formValues = this.customerTransferForm.value;
    console.log('formValues', formValues);
    const newCustomerData:any = this.data
    this.customerService.transfertCustomer(newCustomerData).subscribe(response=>{
      console.log('transfertCustomer respoense', response)
    })
  }

  handleStatusTrackBy: TrackByFunction<{ label: string; value: string }> = (
    index,
    status
  ) => status.value;

  handleForm() {
    this.customerTransferForm = this.formBuilder.group({
      agentCode: [null, Validators.required],
      degree: [false, Validators.required],
    });
  }
}
