import { createContainer } from './container';
import { ConsoleView } from './Views/ConsoleView';

const container = createContainer();
const consoleView = new ConsoleView(container);
consoleView.runDemo();
