export function* phoneLexer(number: string) {
  let index = -1;
  while (index < number.length) {
    yield number[index];
  }
}
