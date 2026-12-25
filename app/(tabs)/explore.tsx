import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const GREEN = "#14F195";

const FEATURED_TOKENS = [
  {
    symbol: "SOL",
    name: "Wrapped SOL",
    mint: "So11111111111111111111111111111111111111112",
    color: "#9945FF",
    icon: "◉",
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    color: "#2775CA",
    icon: "$",
  },
] as const;

const shortenAddress = (address: string) =>
  `${address.slice(0, 5)}…${address.slice(-5)}`;

export default function ExploreScreen() {
  const router = useRouter();
  const [mint, setMint] = useState("");

  const openToken = (address: string) => {
    const cleanAddress = address.trim();
    if (!cleanAddress) return;

    router.push({ pathname: "/token/[mint]", params: { mint: cleanAddress } });
    setMint("");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>SOLANA ECOSYSTEM</Text>
            <Text style={styles.title}>Explore</Text>
            <Text style={styles.subtitle}>Look up tokens by mint address.</Text>
          </View>
          <View style={styles.headerIcon}>
            <Ionicons name="compass-outline" size={22} color={GREEN} />
          </View>
        </View>

        <View style={styles.searchCard}>
          <Text style={styles.searchLabel}>TOKEN MINT ADDRESS</Text>
          <View style={styles.searchInputRow}>
            <Ionicons name="search-outline" size={19} color="#777B88" />
            <TextInput
              value={mint}
              onChangeText={setMint}
              onSubmitEditing={() => openToken(mint)}
              placeholder="Paste a Solana token mint"
              placeholderTextColor="#777B88"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              style={styles.searchInput}
              accessibilityLabel="Token mint address"
            />
            {mint.length > 0 && (
              <TouchableOpacity
                onPress={() => setMint("")}
                accessibilityRole="button"
                accessibilityLabel="Clear mint address"
                hitSlop={8}
              >
                <Ionicons name="close-circle" size={19} color="#777B88" />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity
            style={[styles.searchButton, !mint.trim() && styles.searchButtonDisabled]}
            onPress={() => openToken(mint)}
            disabled={!mint.trim()}
            accessibilityRole="button"
          >
            <Text style={styles.searchButtonText}>View token</Text>
            <Ionicons name="arrow-forward" size={16} color="#0D0D12" />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Popular tokens</Text>
            <Text style={styles.sectionSubtitle}>Quick links to token details</Text>
          </View>
          <View style={styles.networkBadge}>
            <View style={styles.networkDot} />
            <Text style={styles.networkText}>MAINNET</Text>
          </View>
        </View>

        <View style={styles.tokenList}>
          {FEATURED_TOKENS.map((token) => (
            <TouchableOpacity
              key={token.symbol}
              style={styles.tokenCard}
              onPress={() => openToken(token.mint)}
              accessibilityRole="button"
              accessibilityLabel={`View ${token.name} token details`}
            >
              <View style={[styles.tokenIcon, { backgroundColor: `${token.color}24` }]}>
                <Text style={[styles.tokenIconText, { color: token.color }]}>
                  {token.icon}
                </Text>
              </View>
              <View style={styles.tokenInfo}>
                <View style={styles.tokenNameRow}>
                  <Text style={styles.tokenSymbol}>{token.symbol}</Text>
                  <Text style={styles.tokenName}>{token.name}</Text>
                </View>
                <Text style={styles.tokenMint}>{shortenAddress(token.mint)}</Text>
              </View>
              <View style={styles.openIcon}>
                <Ionicons name="arrow-up-right-box" size={17} color="#A6A8B4" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons name="information-circle-outline" size={19} color={GREEN} />
          </View>
          <Text style={styles.infoText}>
            Token details are loaded from Solana Mainnet. Check the mint address
            before relying on a token’s identity.
          </Text>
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
    letterSpacing: 1.7,
    marginBottom: 5,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
    letterSpacing: -0.6,
  },
  subtitle: {
    color: "#858895",
    fontSize: 13,
    marginTop: 6,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#17191F",
    borderWidth: 1,
    borderColor: "#262832",
    alignItems: "center",
    justifyContent: "center",
  },
  searchCard: {
    padding: 16,
    marginBottom: 28,
    borderRadius: 18,
    backgroundColor: "#17191F",
    borderWidth: 1,
    borderColor: "#262832",
  },
  searchLabel: {
    color: "#858895",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.1,
    marginBottom: 10,
  },
  searchInputRow: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#101116",
    borderWidth: 1,
    borderColor: "#2A2C35",
  },
  searchInput: {
    flex: 1,
    color: "#F5F5F7",
    fontSize: 13,
    paddingVertical: 10,
  },
  searchButton: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 12,
    borderRadius: 12,
    backgroundColor: GREEN,
  },
  searchButtonDisabled: {
    opacity: 0.55,
  },
  searchButtonText: {
    color: "#0D0D12",
    fontSize: 13,
    fontWeight: "700",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#F5F5F7",
    fontSize: 17,
    fontWeight: "700",
  },
  sectionSubtitle: {
    color: "#858895",
    fontSize: 12,
    marginTop: 4,
  },
  networkBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: "#123126",
  },
  networkDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GREEN,
  },
  networkText: {
    color: GREEN,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  tokenList: {
    gap: 10,
    marginBottom: 18,
  },
  tokenCard: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: "#17191F",
    borderWidth: 1,
    borderColor: "#262832",
  },
  tokenIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  tokenIconText: {
    fontSize: 21,
    fontWeight: "700",
  },
  tokenInfo: {
    flex: 1,
  },
  tokenNameRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    columnGap: 7,
    rowGap: 3,
  },
  tokenSymbol: {
    color: "#F5F5F7",
    fontSize: 14,
    fontWeight: "700",
  },
  tokenName: {
    color: "#858895",
    fontSize: 12,
  },
  tokenMint: {
    color: "#777B88",
    fontSize: 11,
    marginTop: 5,
    fontVariant: ["tabular-nums"],
  },
  openIcon: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: "#22242C",
    alignItems: "center",
    justifyContent: "center",
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    padding: 14,
    borderRadius: 14,
    backgroundColor: "#141A17",
    borderWidth: 1,
    borderColor: "#20352B",
  },
  infoIcon: {
    marginTop: 1,
  },
  infoText: {
    flex: 1,
    color: "#A6B4AA",
    fontSize: 12,
    lineHeight: 18,
  },
});
