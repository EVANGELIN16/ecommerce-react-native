import "react-native-gesture-handler";
import "./global.css";

import { useEffect } from "react";

import * as Notifications from "expo-notifications";

import { enableScreens } from "react-native-screens";

import AppNavigator from "./src/navigation/AppNavigator";

import { registerForPushNotificationsAsync } from "./src/utils/registerForPushNotifications";

enableScreens();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  useEffect(() => {
    registerForPushNotificationsAsync();
  }, []);

  return <AppNavigator />;
}