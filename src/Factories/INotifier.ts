export interface INotifier {
  send(to: string, subject: string, body: string): void;
  getChannel(): string;
}
