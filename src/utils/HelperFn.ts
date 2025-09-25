export function range(start: number, end: number, step: number = 1): Array<number> {
  const response = [];
  for (let i = start; i <= end; i += step) {
    response.push(i);
  }
  return response
}
