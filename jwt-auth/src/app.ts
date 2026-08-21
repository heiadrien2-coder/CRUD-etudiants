import express from 'express';

import { appConfig } from './config/env';
import authRoutes from './routes/authRoutes';

const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes);

app.listen(appConfig.port, () => {
  console.log(`Serveur demarre sur le port ${appConfig.port}`);
});
