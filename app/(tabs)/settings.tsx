import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Alert,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const GREEN = "#14F195";

export default function SettingsScreen() {
  const router = useRouter();
  const openSolscan = async () => {
    try {
      await Linking.openURL("https://solscan.io");
    } catch {
      Alert.alert("Unable to open link", "Please try again in a moment.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>SOLSCAN</Text>
            <Text style={styles.title}>Settings</Text>
          </View>
          <View style={styles.headerIcon}>
            <Ionicons name="options-outline" size={21} color={GREEN} />
          </View>
        </View>

        <View style={styles.networkCard}>
          <View style={styles.networkIcon}>
            <Ionicons name="globe-outline" size={21} color={GREEN} />
          </View>
          <View style={styles.networkCopy}>
            <Text style={styles.cardOverline}>CONNECTED NETWORK</Text>
            <Text style={styles.networkName}>Solana Mainnet</Text>
          </View>
          <View style={styles.liveBadge}>
            <Text style={styles.liveText}>MAINNET</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>APP PREFERENCES</Text>
        <View style={styles.card}>
          <View style={styles.preferenceRow}>
            <View style={styles.rowIcon}>
              <Ionicons name="moon-outline" size={19} color="#A6A8B4" />
            </View>
            <View style={styles.rowCopy}>
              <Text style={styles.rowTitle}>Appearance</Text>
              <Text style={styles.rowSubtitle}>Dark theme</Text>
            </View>
            <Text style={styles.currentValue}>DARK</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>QUICK LINKS</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.linkRow}
            onPress={() => router.navigate("/")}
            accessibilityRole="button"
          >
            <View style={styles.rowIcon}>
              <Ionicons name="wallet-outline" size={19} color="#A6A8B4" />
            </View>
            <View style={styles.rowCopy}>
              <Text style={styles.rowTitle}>Wallet lookup</Text>
              <Text style={styles.rowSubtitle}>View balances and activity</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#686B78" />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity
            style={styles.linkRow}
            onPress={openSolscan}
            accessibilityRole="link"
          >
            <View style={styles.rowIcon}>
              <Ionicons name="open-outline" size={19} color="#A6A8B4" />
            </View>
            <View style={styles.rowCopy}>
              <Text style={styles.rowTitle}>Open Solscan</Text>
              <Text style={styles.rowSubtitle}>Visit the Solana block explorer</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#686B78" />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerMark}>
            <Ionicons name="flash" size={14} color="#0D0D12" />
          </View>
          <Text style={styles.footerText}>SolScan</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0D0D12",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 36,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  eyebrow: {
    color: GREEN,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.8,
    marginBottom: 5,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
    letterSpacing: -0.6,
  },
  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#17191F",
    borderWidth: 1,
    borderColor: "#262832",
    alignItems: "center",
    justifyContent: "center",
  },
  networkCard: {
    minHeight: 82,
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginBottom: 28,
    borderRadius: 18,
    backgroundColor: "#17191F",
    borderWidth: 1,
    borderColor: "#262832",
  },
  networkIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#123126",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  networkCopy: {
    flex: 1,
  },
  cardOverline: {
    color: "#777B88",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.1,
    marginBottom: 5,
  },
  networkName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: "#123126",
  },
  liveText: {
    color: GREEN,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  sectionTitle: {
    color: "#777B88",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 10,
    marginLeft: 3,
  },
  card: {
    paddingHorizontal: 14,
    marginBottom: 25,
    borderRadius: 17,
    backgroundColor: "#17191F",
    borderWidth: 1,
    borderColor: "#262832",
  },
  preferenceRow: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
  },
  linkRow: {
    minHeight: 75,
    flexDirection: "row",
    alignItems: "center",
  },
  rowIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#22242C",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  rowCopy: {
    flex: 1,
  },
  rowTitle: {
    color: "#F5F5F7",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  rowSubtitle: {
    color: "#858895",
    fontSize: 12,
  },
  currentValue: {
    color: GREEN,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.7,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#2A2C35",
    marginLeft: 50,
  },
  footer: {
    alignItems: "center",
    paddingTop: 3,
  },
  footerMark: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GREEN,
    marginBottom: 8,
  },
  footerText: {
    color: "#D7D8DE",
    fontSize: 12,
    fontWeight: "600",
  },
  version: {
    color: "#686B78",
    fontSize: 11,
    marginTop: 4,
  },
});
