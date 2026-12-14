import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { WalletScreen } from "./src/screens/WalletScreen";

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
    backgroundColor: "#0D0D12",
  },
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#16161D",
    borderTopWidth: 1,
    borderTopColor: "#2A2A35",
    paddingBottom: 8,
    paddingTop: 12,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  tabIcon: {
    color: "#6B7280",
    fontSize: 20,
  },
  tabIconActive: {
    color: "#14F195",
  },
  tabLabel: {
    color: "#6B7280",
    fontSize: 12,
  },
  tabActive: {
    color: "#14F195",
  },
});