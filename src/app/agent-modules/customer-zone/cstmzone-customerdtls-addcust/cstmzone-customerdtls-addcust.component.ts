import { ValidateDateOfBirthService } from '&app/@core/services/validateDateOfBirth-service';
import { CountryModel } from '&app/agent-modules/models/country.model';
import { CountriesService } from '&app/agent-modules/services/countries.service';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { ProductsService } from '&app/agent-modules/services/products.service';
import { Component, OnDestroy, OnInit, TrackByFunction } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';

interface Country {
  name: string;
  alpha2Code: string;
  alpha3Code: string;
  numericCode: string;
  callingCode: string;
}

@Component({
  selector: 'app-cstmzone-customerdtls-addcust',
  templateUrl: './cstmzone-customerdtls-addcust.component.html',
  styleUrls: ['./cstmzone-customerdtls-addcust.component.scss'],
})
export class CstmzoneCustomerdtlsAddcustComponent implements OnInit,OnDestroy {
  hideRequired = 'true';
  newCustomerForm: FormGroup;
  unsubscribe = new Subject();
  productsList: string[] = [];
 countries:CountryModel[]

 countrySelected:string =''

 countryLabel = "Pays"

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private productsService: ProductsService,
    private countriesService:CountriesService,
    private customerService:CustomerServiceService,
    public validateDateOfBirthService :ValidateDateOfBirthService,
  ) {
    this.handleForm();
  }
 
  ngOnInit() {
    this.getProducts();
    this.getCounties()
  }

  getProducts() {
    this.productsService
      .getProductsByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((products) => {
        this.productsList = products.primeProducts;
      });
  }

  onCountrySelected($event: Country) {
  }

  getCounties() {
    this.countriesService.getCountriesByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((countries) => {
        this.countries = countries;
      });
  }

  handleTranslationToCountryCode(isoCode:string){
    const countryCode:string = isoCode.slice(0, -1);
    return countryCode.toLowerCase()
  }

  dropdownCountrySelectedItem(event:any){
    this.countrySelected = event.value.iso3
  }


  handleCountryTrackBy: TrackByFunction<CountryModel> = (index, country) => country.iso3;

  productsTrackBy:TrackByFunction<string>=(index: number,product) => product

  onCancel() {
    this.dialogRef.close(CstmzoneCustomerdtlsAddcustComponent);
  }

  handleSubmitForm(){
    const newCustomerValue = this.newCustomerForm.value
   this.customerService.postCustomer(newCustomerValue).subscribe(()=>{
    
   })

  }

  handleForm() {
    this.newCustomerForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      dob: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      emailId: ['', Validators.required, Validators.email],
      address_ln1: ['',Validators.required],
      address_ln2: [''],
      region: [''],
      country: [''],
      coments: [''],
      contract_no: [''],
      productName: [''],
      plan_name: [''],
    });
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }

}
