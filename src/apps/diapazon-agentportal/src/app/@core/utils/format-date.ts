import { DateTypeFormat } from "&app/@shares";
import { DatePipe } from "@angular/common";
import { DatePipeTransformService } from "../services/datePipe-transform-service";

export function getDateFormatString(_locale: string): string {
  if (_locale === "en-GB") {
    return "YYYY-MM-DD";
  } else if (_locale === "fr") {
    return "DD-MM-YYYY";
  }
  return "";
}

export function dateFormat(
  dobString: string,
  isLead: boolean,
  datepipe: DatePipe,
) {
  let formattedDate = "";
  if (dobString && isLead) {
    const parts = dobString.split("-");
    if (parts.length === 3) {
      formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
    } else {
      console.error("Invalid date string format:", dobString);
    }
  } else {
    formattedDate = datepipe.transform(dobString, "yyyy-MM-dd");
  }
  return formattedDate;
}

export function dateFormatSlashTodash(dataValue: string, datepipe: DatePipe) {
  let formattedDate = "";
  const isDateIncludedSlash = dataValue?.includes("/");

  if (isDateIncludedSlash) {
    const parts = dataValue.split("/");

    if (parts.length !== 3) {
      console.error("Invalid date string format:", dataValue);
      return undefined;
    }
    const [part1, part2, part3] = parts;
    if (part1.length === 4) {
      // ISO format: YYYY-MM-DD
      formattedDate = datepipe.transform(dataValue, "yyyy-MM-dd");
      return formattedDate;
    }

    formattedDate = `${part3}-${part2}-${part1}`;
  }

  return formattedDate;
}

export function formatToStandartDate(
  dateValue: string | Date,
  datepipe: DatePipe,
) {
  const selectedLang = localStorage.getItem("lang") || "fr";
  const dateType =
    selectedLang === DateTypeFormat.EN ? "yyyy/MM/dd" : "dd/MM/yyyy";

  if (!dateValue) {
    return undefined;
  }

  if (dateValue instanceof Date) {
    return datepipe.transform(dateValue, dateType);
  }

  const dataSplit = dateValue.split("-");

  if (dataSplit.length !== 3) {
    console.error("Invalid date string format:", dateValue);
    return undefined;
  }

  const [part1, part2, part3] = dataSplit;

  if (part1.length === 4) {
    // ISO format: YYYY-MM-DD
    return datepipe.transform(dateValue, dateType);
  } else if (part1.length === 2) {
    // Custom format: DD-MM-YYYY or MM-DD-YYYY
    const formattedDate =
      selectedLang === DateTypeFormat.EN
        ? `${part3}/${part2}/${part1}`
        : `${part1}/${part2}/${part3}`;
    return formattedDate;
  } else {
    console.error("Invalid date string format:", dateValue);
    return undefined;
  }
}

export function changeDateSeparator(
  dateValue: string | Date,
  datepipe: DatePipe,
  dateType: string,
  lang?: string,
) {
  if (!dateValue) {
    return undefined;
  }

  if (dateValue instanceof Date) {
    return datepipe.transform(dateValue, dateType);
  }
  const isDateIncludedSlash = dateValue.includes("/");

  if (isDateIncludedSlash) {
    const dataSplit = dateValue.split("/");
    if (dataSplit.length !== 3) {
      console.error("Invalid date string format:", dateValue);
      return undefined;
    }
    const [part1, part2, part3] = dataSplit;

    const formattedDate = `${part1}-${part2}-${part3}`;
    return formattedDate;
  } else if (lang === "FR") {
    const dataSplit = dateValue.split("-");
    if (dataSplit.length !== 3) {
      console.error("Invalid date string format:", dateValue);
      return undefined;
    }
    const [part1, part2, part3] = dataSplit;

    const formattedDate = `${part3}/${part2}/${part1}`;
    return formattedDate;
  } else {
    const dataSplit = dateValue.split("-");
    if (dataSplit.length !== 3) {
      console.error("Invalid date string format:", dateValue);
      return undefined;
    }
    const [part1, part2, part3] = dataSplit;

    const formattedDate = `${part1}/${part2}/${part3}`;
    return formattedDate;
  }
}

export function formatDate(
  datePipeTransformService: DatePipeTransformService,
  date: Date,
): string {
  return datePipeTransformService.dateTransfom(date, "dd/MM/YYY");
}
