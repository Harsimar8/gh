import * as Cesium from 'cesium';

(window as any).CESIUM_BASE_URL = '/cesium';

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch(err => console.error(err));