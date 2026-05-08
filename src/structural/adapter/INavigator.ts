// Новий інтерфейс навігатора
export interface INavigator {
  getRoute(from: string, to: string): string;
}
