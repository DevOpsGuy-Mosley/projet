import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import {
  DMWProductCatalog,
  DirectProductDtls,
  DMWAllProductsDetails,
} from "&app/agent-modules/models/InfoServiceDS";
import {
  PonctualContractCheckingDtls,
  PonctualContractCheckingReq,
  PunctualSrchDtlsResp,
} from "&app/agent-modules/models/PunctualpayDS";
import { ProductdetailsServiceService } from "&app/agent-modules/services/productdetails-service.service";
import { PunctualpayServiceService } from "&app/agent-modules/services/punctualpay-service.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";

@Component({
  selector: "app-punctualpay-search",
  templateUrl: "./punctualpay-search.component.html",
  styleUrls: ["./punctualpay-search.component.scss"],
})
export class PunctualpaySearchComponent implements OnInit {
  hideRequired = true;
  valuebank: string;
  typepdt: string;
  arrtypepdt: string[] = [];
  arrnamepdt: string[] = [];
  arrnamepdt2: string[] = [];
  pdtcode = 0;
  productType: string;

  agentDtls: UserModule;
  isPunctualPay = false;

  dMWProductCatalog: DMWProductCatalog[] = [];

  productCatalog: DirectProductDtls = {
    auto: this.dMWProductCatalog,
    saving: this.dMWProductCatalog,
    accident: this.dMWProductCatalog,
    moto: this.dMWProductCatalog,
    funeral: this.dMWProductCatalog,
    habitation: this.dMWProductCatalog,
  };

  dMWAllProductsDetails: DMWAllProductsDetails;
  ponctualContractCheckingDtls: PonctualContractCheckingDtls = {
    bankCode: "",
    contractNumber: "",
    isBankSouscriptionContract: false,
    productCode: 0,
    productType: "",
  };

  ponctualContractCheckingReq: PonctualContractCheckingReq = {
    agentID: "",
    ponctualContractCheckingDtls: this.ponctualContractCheckingDtls,
  };
  punctualSrchDtlsResp: PunctualSrchDtlsResp;

  fGpunctualPaySearch: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private punctualservice: PunctualpayServiceService,
    private userService: UserService,
    private productdetailsServiceService: ProductdetailsServiceService
  ) {}

  ngOnInit() {
    this.handleFGpunctualPaySearch();
    this.agentDtls = this.userService.getUserInfos();
    this.getDmwAllProductsDetails();
  }

  getDmwAllProductsDetails() {
    this.productdetailsServiceService
      .GetPdtDetails()
      .subscribe(
        async (resp: { dMWAllProductsDetails: DMWAllProductsDetails }) => {
          this.dMWAllProductsDetails = resp.dMWAllProductsDetails;
        }
      );
  }

  bankNameValue(value: string) {
    const bankvalue = value;
    this.dMWAllProductsDetails.bancaProducts.forEach((element) => {
      if (element.bankCode === bankvalue) {
        this.arrtypepdt = [];
        this.arrnamepdt = [];

        this.productCatalog = element.catalog;

        if (this.productCatalog.accident.length !== 0) {
          this.arrtypepdt.push("ACCIDENT");
        }
        if (this.productCatalog.auto.length !== 0) {
          this.arrtypepdt.push("AUTO");
        }
        if (this.productCatalog.funeral.length !== 0) {
          this.arrtypepdt.push("FUNERAL");
        }
        if (this.productCatalog.habitation.length !== 0) {
          this.arrtypepdt.push("HABITATION");
        }
        if (this.productCatalog.moto.length !== 0) {
          this.arrtypepdt.push("MOTO");
        }
        if (this.productCatalog.saving.length !== 0) {
          this.arrtypepdt.push("SAVING");
        }
        this.setDropdownPdt(this.fGpunctualPaySearch.value.ddnProduct);
      }
    });
  }

  typeProductValue(typpdt: string) {
    this.setDropdownPdt(typpdt);
  }

  setDropdownPdt(typpdt: string) {
    const pdttype: string = typpdt;
    this.arrnamepdt = [];

    this.productCatalog.accident.forEach((element) => {
      if (element.category === pdttype) {
        this.arrnamepdt.push(element.productName);
        this.pdtcode = element.productCode;
        sessionStorage.setItem("pdtcode", this.pdtcode.toString());
      }
    });
    this.productCatalog.auto.forEach((element) => {
      if (element.category === pdttype) {
        this.arrnamepdt.push(element.productName);
        this.pdtcode = element.productCode;
        sessionStorage.setItem("pdtcode", this.pdtcode.toString());
      }
    });
    this.productCatalog.funeral.forEach((element) => {
      if (element.category === pdttype) {
        this.arrnamepdt.push(element.productName);
        this.pdtcode = element.productCode;
        sessionStorage.setItem("pdtcode", this.pdtcode.toString());
      }
    });
    this.productCatalog.habitation.forEach((element) => {
      if (element.category === pdttype) {
        this.arrnamepdt.push(element.productName);
        this.pdtcode = element.productCode;
        sessionStorage.setItem("pdtcode", this.pdtcode.toString());
      }
    });
    this.productCatalog.moto.forEach((element) => {
      if (element.category === pdttype) {
        this.arrnamepdt.push(element.productName);
        this.pdtcode = element.productCode;
        sessionStorage.setItem("pdtcode", this.pdtcode.toString());
      }
    });
    this.productCatalog.saving.forEach((element) => {
      if (element.category === pdttype) {
        this.arrnamepdt.push(element.productName);
        this.pdtcode = element.productCode;
        sessionStorage.setItem("pdtcode", this.pdtcode.toString());
      }
    });
  }

  bankContractValue(bankvalue: string) {
    this.valuebank = bankvalue;

    if (this.valuebank === "false") {
      if (this.dMWAllProductsDetails?.directProducts?.accident?.length !== 0) {
        this.dMWAllProductsDetails?.directProducts?.accident?.forEach(
          (element) => {
            this.arrnamepdt2?.push(element?.productName);
          }
        );
      }

      if (this.dMWAllProductsDetails?.directProducts?.auto?.length !== 0) {
        this.dMWAllProductsDetails?.directProducts?.auto?.forEach((element) => {
          this.arrnamepdt2.push(element.productName);
        });
      }
      if (this.dMWAllProductsDetails?.directProducts?.funeral?.length !== 0) {
        this.dMWAllProductsDetails?.directProducts?.funeral?.forEach(
          (element) => {
            this.arrnamepdt2.push(element.productName);
          }
        );
      }
      if (
        this.dMWAllProductsDetails?.directProducts?.habitation?.length !== 0
      ) {
        this.dMWAllProductsDetails?.directProducts?.habitation?.forEach(
          (element) => {
            this.arrnamepdt2?.push(element.productName);
          }
        );
      }
      if (this.dMWAllProductsDetails?.directProducts?.moto?.length !== 0) {
        this.dMWAllProductsDetails?.directProducts?.moto?.forEach((element) => {
          this.arrnamepdt2.push(element?.productName);
        });
      }
      if (this.dMWAllProductsDetails?.directProducts?.saving?.length !== 0) {
        this.dMWAllProductsDetails?.directProducts?.saving?.forEach(
          (element) => {
            this.arrnamepdt2.push(element?.productName);
          }
        );
      }
    }
  }

  typeProductValue2(typpdt: string) {
    this.typepdt = typpdt;

    this.dMWAllProductsDetails?.directProducts?.accident?.forEach((element) => {
      if (element.productName === this.typepdt) {
        this.productType = element.category;
        this.pdtcode = element.productCode;
      }
    });
    this.dMWAllProductsDetails?.directProducts?.auto.forEach((element) => {
      if (element.productName === this.typepdt) {
        this.productType = element.category;
        this.pdtcode = element.productCode;
      }
    });
    this.dMWAllProductsDetails?.directProducts?.funeral.forEach((element) => {
      if (element.productName === this.typepdt) {
        this.productType = element.category;
        this.pdtcode = element.productCode;
      }
    });
    this.dMWAllProductsDetails?.directProducts?.habitation.forEach(
      (element) => {
        if (element.productName === this.typepdt) {
          this.productType = element.category;
          this.pdtcode = element.productCode;
        }
      }
    );
    this.dMWAllProductsDetails?.directProducts?.moto?.forEach((element) => {
      if (element.productName === this.typepdt) {
        this.productType = element.category;
        this.pdtcode = element.productCode;
      }
    });
    this.dMWAllProductsDetails?.directProducts?.saving.forEach((element) => {
      if (element.productName === this.typepdt) {
        this.productType = element.category;
        this.pdtcode = element.productCode;
      }
    });
  }

  fnSearch() {
    // this.ponctualContractCheckingReq.agentID = this.agentDtls.codedp;

    this.ponctualContractCheckingReq.ponctualContractCheckingDtls.bankCode =
      this.fGpunctualPaySearch.value.ddnBankName;

    this.ponctualContractCheckingReq.ponctualContractCheckingDtls.contractNumber =
      this.fGpunctualPaySearch.value.txtContractNo;

    if (this.fGpunctualPaySearch.value.ddnBank === "true") {
      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.isBankSouscriptionContract =
        true;

      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.productType =
        this.fGpunctualPaySearch?.value?.ddnProductType;

      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.productCode =
        Number(sessionStorage?.getItem("pdtcode"));
    } else if (this.fGpunctualPaySearch?.value?.ddnBank === "false") {
      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.isBankSouscriptionContract =
        false;

      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.productType =
        this.productType;

      this.ponctualContractCheckingReq.ponctualContractCheckingDtls.productCode =
        this.pdtcode;
    }

    this.punctualservice
      .SearchContract(this.ponctualContractCheckingReq)
      .subscribe(async (data) => {
        this.punctualSrchDtlsResp = data;
        if (this.punctualSrchDtlsResp.status) {
          this.punctualservice.setPunctualPayResponse(
            this.punctualSrchDtlsResp
          );
          this.router.navigate([
            "PunctualPayment/PayforThirdParty/PayforThirdPartyStepper",
          ]);
          this.isPunctualPay = true;
        }
      });
  }

  handleFGpunctualPaySearch() {
    this.fGpunctualPaySearch = this.formBuilder.group({
      ddnBank: [""],
      ddnProductType: [""],
      ddnBankName: [""],
      ddnProductNmae: [""],
      ddnProductNmae2: [""],
      txtContractNo: [""],
    });
  }
}
