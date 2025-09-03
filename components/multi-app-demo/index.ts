export { MultiAppDemo } from './MultiAppDemo';
export { AppHeader } from './AppHeader';
export { MessageList } from './MessageList';
export { AppScreen as AppScreenComponent } from './AppScreen';
export { NotificationPopup } from './NotificationPopup';
export { PhoneFrame } from './PhoneFrame';
export { DemoStats } from './DemoStats';
export { useMultiAppDemo } from './hooks/useMultiAppDemo';

// Types
export type {
  Message,
  AppScreen,
  Notification,
  MultiAppDemoProps,
  Conversation
} from './types';

// Config
export {
  appConfig,
  initialScreens,
  conversationQueue,
  notificationQueue
} from './config';
