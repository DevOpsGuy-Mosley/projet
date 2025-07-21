export function jsonToUrlEncoded(json: Record<string, any>): string {
  const urlSearchParams = new URLSearchParams();

  Object.keys(json).forEach((key) => {
    urlSearchParams.append(key, json[key]);
  });

  return urlSearchParams.toString();
}
