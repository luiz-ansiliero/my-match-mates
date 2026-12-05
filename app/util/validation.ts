import $ from 'jquery';

export function passVal0(userInput: HTMLInputElement): boolean {
  return userInput.value.length >= 4;
}
export function passVal1(userInput: HTMLInputElement): boolean {
  return (/[a-z]/ as RegExp).test(userInput.value) && (/[A-Z]/ as RegExp).test(userInput.value);
}

export function passVal2(userInput: HTMLInputElement): boolean {
  return (
    userInput.value !== '' && userInput.value !== ($('#cad-username')[0] as HTMLInputElement).value
  );
}
export function passVal3(userInput: HTMLInputElement): boolean {
  return (/[0-9]/ as RegExp).test(userInput.value);
}
export function passVal4(userInput: HTMLInputElement): boolean {
  return (/[!@#$%&*,.]/ as RegExp).test(userInput.value);
}

export function valRID1(sides: string[]): boolean {
  return sides.length === 2;
}
export function valRID2(sides: string[]): boolean {
  const gameName: string = sides[0] ?? '';
  return (
    (/^[a-zA-Z0-9]+$/ as RegExp).test(sides[0] as string) &&
    gameName.length <= 16 &&
    gameName.length >= 3
  );
}
export function valRID3(sides: string[]): boolean {
  const tagLine: string = sides[1] ?? '';
  return (
    (/^[a-zA-Z0-9]+$/ as RegExp).test(sides[1] as string) &&
    tagLine.length <= 5 &&
    tagLine.length >= 3
  );
}
