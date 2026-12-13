import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { WalletScreen } from "./src/screens/walletscreen";

export default function App() {
  const [activeTab, setActiveTab] = useState<"wallet" | "swap">("wallet");

  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.safeArea}>
        {activeTab === "wallet" ? (
          <WalletScreen />
        ) : (
          <View style={s.screen}>
            <Text>Swap</Text>
          </View>
        )}
        
        <View style={s.tabBar}>
          <TouchableOpacity
            style={s.tab}
            onPress={() => setActiveTab("wallet")}
          >
            <Text style={[s.tabIcon, activeTab === "wallet" && s.tabIconActive]}>▣</Text>
            <Text style={[s.tabLabel, activeTab === "wallet" && s.tabActive]}>
              Wallet
              </Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.tab} onPress={() => setActiveTab("swap")}>
            <Text style={[s.tabIcon, activeTab === "swap" && s.tabIconActive]}>⇄</Text>
            <Text style={[s.tabLabel, activeTab === "swap" && s.tabActive]}>
              Swap
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  tabBar: {
    flexDirection: "row",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
  },
  tabLabel: {
    color: "#888",
  },
  tabIcon: {
    color: "#6B7280",
    fontSize: 24,
  },
  tabIconActive: {
    color: "#14F195",
  },
  tabActive: {
    color: "#14F195",
  },
});