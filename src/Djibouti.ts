export const DJIBOUTI = "253"
export const DJIBOUTI_FIXED_LINE_21 = "21"
export const DJIBOUTI_FIXED_LINE_27 = "27"
export const DJIBOUTI_MOBILE_LINE = "77"
export const DJIBOUTI_FORMAT = "DD DD DDDD"

function validateNumberDjibouti (number: string, includesCountryCode = false): boolean {
  number = number.replace(/\D/, "");
  if (includesCountryCode) {
    if (!number.startsWith(`${DJIBOUTI}`)) {
      return false;
    }
    number = number.slice(`${DJIBOUTI}`.length);
  }
  if (!number.startsWith(`${DJIBOUTI_FIXED_LINE_21}`) &&
    !number.startsWith(`${DJIBOUTI_FIXED_LINE_27}`) &&
    !number.startsWith(`${DJIBOUTI_MOBILE_LINE}`))
  {
    return false;
  }
  number = number.slice(2);
  return number.length >= 6;
}
