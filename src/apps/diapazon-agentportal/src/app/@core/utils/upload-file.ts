import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import { Files } from "&app/agent-modules/models/subscriptionDS";

export function isUploadFileMaxSize(fileSize: number, maxSize: number) {
  return fileSize > maxSize;
}

export function uploadFile(event: Event, maxSize?: number) {
  const tempfile: Files = {
    content: "",
    doctype: 0,
    name: "",
  };

  const target = event.target as HTMLInputElement;
  const file: File = (target.files as FileList)[0];
  const reader = new FileReader();
  const currentMaxSize = maxSize ?? 5 * 1024 * 1024; // 10 MB

  if (!isUploadFileMaxSize(file.size, currentMaxSize)) {
    reader.readAsDataURL(file);

    reader.onload = () => {
      if (reader.result !== null) {
        tempfile.content = reader.result.toString() || "";
      }
    };

    tempfile.name = file.name as string;
    tempfile.doctype =
      getFileType(tempfile?.name?.split(".")?.pop()?.toUpperCase() as string) ||
      0;
  } else {
    alert("La taille du fichier ne doit pas dépasse  (5MB)");
  }

  return tempfile;
}

export function uploadFileByAsync(event: Event): Promise<Files> {
  return new Promise((resolve, reject) => {
    const target = event.target as HTMLInputElement;
    const file = target?.files?.[0];

    if (!file) {
      return reject("No file selected");
    }

    const reader = new FileReader();
    reader.onload = () => {
      const content = reader.result as string;

      resolve({
        content,
        doctype: 4,
        name: file.name,
      });
    };

    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

export function getFileType(type: string): DocType {
  const fileTypeMap: { [key: string]: DocType } = {
    CSV: DocType.XLS,
    XLS: DocType.XLS,
    XLSX: DocType.XLSX,
    PDF: DocType.PDF,
    JPG: DocType.JPG,
    PNG: DocType.PNG,
  };

  return fileTypeMap[type] || 0;
}
