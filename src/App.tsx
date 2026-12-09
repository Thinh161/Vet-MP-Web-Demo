
import React, { useEffect } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  Provider,
} from "react-redux";
import * as SplashScreen from "expo-splash-screen";
import Navigation from "./navigation/Navigation"
import { injectStore } from "./config/api"
import store from "./redux/store";

SplashScreen.preventAutoHideAsync().catch(() => {});

injectStore(store);

const webOrigin =
  typeof globalThis !== "undefined" &&
  "location" in globalThis
    ? (globalThis as any).location?.origin
    : undefined;

const linking = {
  enabled: true as const,
  prefixes: [
    "petclinic://",
    ...(webOrigin ? [webOrigin] : []),
  ],
};

const App = () => {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  const appTree = (
    <SafeAreaProvider>
      <Provider store={store}>
        <Navigation linking={linking} />
      </Provider>
    </SafeAreaProvider>
  );

  if (Platform.OS === "web") {
    return (
      <View style={styles.webOuter}>
        <View style={styles.webShell}>{appTree}</View>
      </View>
    );
  }

  return appTree;
};

const styles = StyleSheet.create({
  webOuter: {
    flex: 1,
    backgroundColor: "#EFE8D8",
    alignItems: "center",
    justifyContent: "center",
  },
  webShell: {
    flex: 1,
    width: "100%",
    maxWidth: 460,
    backgroundColor: "#FFFDF7",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
  },
});

export default App;

