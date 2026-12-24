import { addons } from 'storybook/manager-api';
import { registerStartViewport } from './utils/start-viewport';

addons.register('start-viewport', registerStartViewport);
