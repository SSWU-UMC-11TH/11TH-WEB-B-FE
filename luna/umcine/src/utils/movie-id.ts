export function isValidMovieId(value: string | number) {
  return /^[1-9]\d*$/.test(String(value)) && Number.isSafeInteger(Number(value))
}
