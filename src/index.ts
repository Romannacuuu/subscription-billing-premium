import express from 'express';
import cors from 'cors';
import { createContainer } from './container';
import { ApiView } from './Views/ApiView';
import { AppConfig } from './Config/AppConfig';

const app = express();
const config = AppConfig.getInstance();
const container = createContainer();

app.use(cors());
app.use(express.json());

const apiView = new ApiView(
  app,
  container.userController,
  container.subscriptionController,
  container.paymentController,
  container.metricsController
);
apiView.registerRoutes();

app.listen(config.port, () => {
  console.log(`🚀 ${config.appName} running on http://localhost:${config.port}`);
  console.log(`📡 API: http://localhost:${config.port}${config.apiPrefix}`);
});

export { app };
