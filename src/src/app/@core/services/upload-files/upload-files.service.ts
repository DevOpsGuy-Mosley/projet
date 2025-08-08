import { Files } from "&app/agent-modules/models/subscriptionDS";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class UploadFilesService {
  async uploadFileByAsync(event: Event): Promise<Files> {
    const file = this.extractFile(event);
    if (!file) {
      return Promise.reject(new Error("No file selected"));
    }
    return this.readFileAsDataURL(file).then((content) => ({
      content,
      doctype: 4,
      name: file.name,
    }));
  }

  private extractFile(event: Event): File | null {
    const input = event.target as HTMLInputElement;
    return input?.files?.[0] ?? null;
  }

  readFileAsDataURL(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => {
        reject(
          new Error(
            `Failed to read file: ${reader.error?.message ?? "File read error"}`,
          ),
        );
      };
      reader.readAsDataURL(file);
    });
  }
}
