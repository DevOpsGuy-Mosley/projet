import { TestBed } from "@angular/core/testing";

import { InfoserviceServiceService } from "./infoservice-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ApiService } from "&app/@core/services/api.service";
import { DatePipe } from "@angular/common";
import { of } from "rxjs";
import {
  ClaimPaymentChoices,
  ClaimRelType,
  ClaimTypes,
  DocType,
} from "../models/InfoServiceDS";
import { MotorProductType, SLAMasterCategoryType } from "../models";

const apiErrorDtls = {
  errorrCode: "",
  actualError: "",
  errorrTitle: "",
  errorrMessage: "",
};

const mockSubmitClaimInfoResp = {
  apiStatus: true,
  claimSubmitted: true,
  apiErrorDtls: apiErrorDtls,
};

// const mockFaqDetailsRep = {
//   apiStatus: true,
//   apiErrorDtls: {
//     errorrCode: "",
//     actualError: "",
//     errorrTitle: "",
//     errorrMessage: "",
//   },
//   faqMaster: {
//     name: "Allianz FAQ",
//     faqTypeInfoList: [
//       {
//         sectionName: "General Questions",
//         sectionNameEnglish: "General Questions",
//         sectionNameFrench: "Questions Générales",
//         faqList: [
//           {
//             faqID: 1,
//             sectionName: "General Questions",
//             faqQuestionEnglish: "What is Allianz?",
//             faqResponseEnglish: "Allianz is a global insurance company.",
//             faqQuestionFrench: "Qu'est-ce qu'Allianz?",
//             faqResponseFrench:
//               "Allianz est une entreprise d'assurance mondiale.",
//           },
//         ],
//       },
//     ],
//   },
// };

const mockSubmitClaimInfoValue = {
  customerID: 142,
  customerEmailID: "test@gmail.com",
  customerComments: "test test test",
  policyNo: "123456789",
  policyProductName: "Life Insurance",
  relationType: ClaimRelType.Self,
  claimType: ClaimTypes.TotalRedemption,
  productName: "Life Insurance",
  sLACategory: SLAMasterCategoryType.ACCIDENT,
  files: [
    {
      content: "test",
      doctype: DocType.PDF,
      name: "test.pdf",
    },
  ],
  basicClaimInfo: {
    firstName: "",
    lastName: "",
    reasonforClaim: "",
    agency: "",
    dateIAD: "",
    bankAccountNumber: "",
    partialBuybackAmount: 0,
  },
  deathandIADClaimInfo: {
    firstName: "",
    lastName: "",
    beneficiaryFirstName: "",
    beneficiaryLastName: "",
    linkwithInsured: "",
    beneficiaryTelephone: "",
    beneficiaryEmailId: "",
    contractName: "",
    numberofContract: "",
    dateofDeath: "",
  },
  partialBuyBackDetails: { pledge: false, reasonOfReq: "" },
  claimPaymentDetels: {
    mobileNumber: "",
    bankname: "",
    agency: "",
    bankAcctNumber: "",
    claimPaymentChoices: ClaimPaymentChoices.BankTrnsfer,
  },
};

const mockGetVechDetailsParam = {
  agentID: "DP-5248",
  type: MotorProductType.Motor,
};

const vehicle = [
  {
    make: "Toyota",
    model: ["Corolla", "Camry"],
  },
];

const mockGetVechDetailsResp = {
  vehicleDtls: vehicle,
  autoMotor: vehicle,
  autoMotorCycle: vehicle,
  apistatus: true,
  apiErrorDtls: apiErrorDtls,
};

describe("InfoserviceServiceService", () => {
  let service: InfoserviceServiceService;
  let apiServiceSpy: jasmine.SpyObj<ApiService>;
  // let datePipe: DatePipe;

  beforeEach(() => {
    apiServiceSpy = jasmine.createSpyObj("ApiService", ["_post"]);
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        DatePipe,
        InfoserviceServiceService,
        { provide: ApiService, useValue: apiServiceSpy },
      ],
    });
    service = TestBed.inject(InfoserviceServiceService);
    // datePipe = TestBed.inject(DatePipe);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should call ApiService._post for lifeClaimSubmit", () => {
    apiServiceSpy._post.and.returnValue(of(mockSubmitClaimInfoResp));
    service
      .lifeClaimSubmit(mockSubmitClaimInfoValue as any)
      .subscribe((resp) => {
        expect(resp).toEqual(mockSubmitClaimInfoResp);
      });
    expect(apiServiceSpy._post).toHaveBeenCalledWith(
      "api/InfoService/SubmitClaimRequest",
      mockSubmitClaimInfoValue,
    );
  });

  // it("should call ApiService._post for apaClaimSubmit", () => {
  //   apiServiceSpy._post.and.returnValue(of(mockSubmitClaimInfoResp));
  //   service
  //     .apaClaimSubmit(mockSubmitClaimInfoValue as any)
  //     .subscribe((resp) => {
  //       expect(resp).toEqual(mockSubmitClaimInfoResp);
  //     });
  //   expect(apiServiceSpy._post).toHaveBeenCalledWith(
  //     "api/InfoService/SubmitClaimAPARequest",
  //     mockSubmitClaimInfoValue,
  //   );
  // });

  it("should call ApiService._post for autoClaimSubmit", () => {
    apiServiceSpy._post.and.returnValue(of(mockSubmitClaimInfoResp));
    service
      .autoClaimSubmit(mockSubmitClaimInfoValue as any)
      .subscribe((resp) => {
        expect(resp).toEqual(mockSubmitClaimInfoResp);
      });
    expect(apiServiceSpy._post).toHaveBeenCalledWith(
      "api/InfoService/SubmitAutoClaimRequest",
      mockSubmitClaimInfoValue,
    );
  });

  it("should call apiService._post with correct arguments and return observable (vehicleList)", (done) => {
    apiServiceSpy._post.and.returnValue(of(mockGetVechDetailsResp));

    service.vehicleList(mockGetVechDetailsParam as any).subscribe((resp) => {
      expect(resp).toEqual(mockGetVechDetailsResp);
      done();
    });

    expect(apiServiceSpy._post).toHaveBeenCalledWith(
      "api/InfoService/VechDetails",
      mockGetVechDetailsParam,
    );
  });

  it("should share the result among multiple subscribers (shareReplay)", (done) => {
    let callCount = 0;
    apiServiceSpy._post.and.callFake((): any => {
      callCount++;
      return of(mockGetVechDetailsResp);
    });

    const obs$ = service.vehicleList(mockGetVechDetailsParam as any);

    obs$.subscribe((resp1) => {
      obs$.subscribe((resp2) => {
        expect(resp1).toEqual(mockGetVechDetailsResp);
        expect(resp2).toEqual(mockGetVechDetailsResp);
        expect(callCount).toBe(1); // shareReplay ensures only one call
        done();
      });
    });
  });
});
