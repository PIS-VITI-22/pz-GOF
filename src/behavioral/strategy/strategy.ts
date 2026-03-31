export interface Strategy {
  // Метод-алгоритм, що оперує над даними
  doAlgorithm(data: number[]): number[];
}