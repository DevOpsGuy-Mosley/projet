import { ValidateDateOfBirthService } from '&app/@core/services/validateDateOfBirth-service';
import { Country } from '&app/@shares/models/country';
import { CustomerDTO } from '&app/@shares/models/customer';
import { Customer } from '&app/agent-modules/models/AgentPoliciesDS';
import { CountryModel } from '&app/agent-modules/models/country.model';
import { ProductsItem } from '&app/agent-modules/models/products.model';
import { CountriesService } from '&app/agent-modules/services/countries.service';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { ProductsService } from '&app/agent-modules/services/products.service';
import { DatePipe } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, TrackByFunction } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-cstmzone-customerdtls-addcust',
  templateUrl: './cstmzone-customerdtls-addcust.component.html',
  styleUrls: ['./cstmzone-customerdtls-addcust.component.scss'],
})
export class CstmzoneCustomerdtlsAddcustComponent implements OnInit, OnDestroy {
  hideRequired = 'true';
  newCustomerForm: FormGroup;
  unsubscribe = new Subject();
  productsList: ProductsItem[] = [];
  countries: CountryModel[];

  countrySelected: string = '';

  labelButton:string ="addd"

  countryLabel = 'Pays';
  isSubmitedLoading: boolean = false;

  constructor(
    private datepipe: DatePipe,
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private productsService: ProductsService,
    private countriesService: CountriesService,
    private customerService: CustomerServiceService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    @Inject(MAT_DIALOG_DATA) public customerData:Customer
  ) {
    this.handleForm();
  }

  ngOnInit() {
    this.getProducts();
    this.getCounties();

    if(this.customerData?.idDiapazon){
      this.labelButton = "btn_validate"
      this.handleInitialeValue()
    }
  }

  handleInitialeValue(){
    console.log("this.customerData.gender",this.customerData.gender)
    this.newCustomerForm.patchValue({
      firstname: this.customerData.firstname??"",
      lastname: this.customerData.lastname??"",
      birthdate:this.customerData.birthdate??"",
      birthplace:this.customerData.birthplace??"",
      phone: this.customerData.phone??"",
      email: this.customerData.email??"",
      matrimonialstatus: this.customerData.matrimonialstatus??"",
      idCardType:this.customerData.idCardType??"",
      idNumber: this.customerData.idNumber??"",
      gender:this.customerData.gender??"",
      address:this.customerData.address??"",
      postalAddress:this.customerData.postalAddress??"",
      accountNumber: this.customerData.accountNumber??"",
      profession: this.customerData.profession??"",
      employer:this.customerData.employer??"",
      rib: this.customerData.rib??"",
    })
  }

  getProducts() {
    this.productsService
      .getProductsByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((products) => {
        const {directProducts} = products
        this.productsList = directProducts.saving;
      });
  }

  onCountrySelected($event: Country) {}

  getCounties() {
    this.countriesService
      .getCountriesByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((countries) => {
        this.countries = countries;
      });
  }

  handleTranslationToCountryCode(isoCode: string) {
    const countryCode: string = isoCode.slice(0, -1);
    return countryCode.toLowerCase();
  }

  dropdownCountrySelectedItem(event: any) {
    this.countrySelected = event.value.iso3;
  }

  handleCountryTrackBy: TrackByFunction<CountryModel> = (index, country) =>
    country.iso3;

  productsTrackBy: TrackByFunction<string> = (index: number, product) =>
    product;

  onCancel() {
    this.dialogRef.close(CstmzoneCustomerdtlsAddcustComponent);
  }

  handleSubmitForm() {
    const newCustomerValue = this.newCustomerForm.value;
    this.isSubmitedLoading = true;
    newCustomerValue.birthdate =
      this.datepipe.transform(newCustomerValue.birthdate, 'yyyy-MM-dd') || '';

      if(!this.customerData?.idDiapazon){
         this.handleCreateCustomer(newCustomerValue)
      }else if(this.customerData?.idDiapazon){
        this.handleUpdateCustomer(newCustomerValue)
      }
   
  }

  handleCreateCustomer(formValue:CustomerDTO){
    this.customerService
    .postCustomer(formValue)
    .subscribe({
      next: (response) => {
         this.isSubmitedLoading = false;
        this.dialogRef.close(CstmzoneCustomerdtlsAddcustComponent);
      },
      error: (err) =>{this.isSubmitedLoading = false;}
  })
  }

  handleUpdateCustomer(formValue:CustomerDTO){
    this.customerService.updateCustomer(formValue).subscribe( 
      {next: (response) => {
      this.isSubmitedLoading = false;
     this.dialogRef.close(CstmzoneCustomerdtlsAddcustComponent);
   },
   error: (err) =>{this.isSubmitedLoading = false;}})
  }

  handleForm() {
    this.newCustomerForm = this.formBuilder.group({
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      birthdate: ['', Validators.required],
      birthplace: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      matrimonialstatus: ['', Validators.required],
      idCardType: ['', Validators.required],
      idNumber: ['', Validators.required],
      gender: ['', Validators.required],
      address: [''],
      postalAddress: [''],
      accountNumber: [0],
      agentCode: [''],
      profession: [''],
      employer: [''],
      rib: [''],
    });
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
