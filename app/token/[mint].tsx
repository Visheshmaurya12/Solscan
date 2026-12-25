import { useLocalSearchParams, useRouter } from "expo-router";
import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";

interface TokenInfo {
  mint: string;
  supply: number | null;
  decimals: number | null;
}

export default function TokenDetailScreen() {
  // Read the dynamic parameter from the URL
  // If URL is /token/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
  // then mint = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
  const { mint } = useLocalSearchParams<{ mint: string }>();
  const mintAddress = Array.isArray(mint) ? mint[0] : mint;
  const router = useRouter();

  const [tokenInfo, setTokenInfo] = useState<TokenInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchTokenInfo() {
      if (!mintAddress) {
        setError("Missing token mint address.");
        setTokenInfo(null);
        setLoading(false);
        return;
      }

      try {
        // Using Solana RPC to get token supply info
        const res = await fetch("https://api.mainnet-beta.solana.com", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            method: "getTokenSupply",
            params: [mintAddress],
          }),
        });

        if (!res.ok) {
          throw new Error(`RPC request failed (${res.status})`);
        }

        const json = await res.json();

        if (json.error) {
          throw new Error(json.error.message || "Failed to fetch token info");
        }

        const value = json.result?.value;
        setTokenInfo({
          mint: mintAddress,
          supply: value?.uiAmount ?? null,
          decimals: value?.decimals ?? null,
        });
        setError(null);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        console.error("Failed to fetch token info:", err);
        setError(
          err instanceof Error ? err.message : "Failed to fetch token info"
        );
        setTokenInfo(null);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchTokenInfo();

    return () => {
      controller.abort();
    };
  }, [mintAddress]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#14F195" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backArrow}>←</Text>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      {/* Token Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Token Details</Text>
      </View>

      {/* Mint Address */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Mint Address</Text>
        <Text style={styles.mintAddress} selectable>
          {mintAddress || "Unknown"}
        </Text>
      </View>

      {/* Error State */}
      {error && (
        <View style={styles.card}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Token Info */}
      {tokenInfo && (
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Total Supply</Text>
            <Text style={styles.infoValue}>
              {tokenInfo.supply !== null
                ? tokenInfo.supply.toLocaleString()
                : "Unknown"}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Decimals</Text>
            <Text style={styles.infoValue}>
              {tokenInfo.decimals !== null ? tokenInfo.decimals : "Unknown"}
            </Text>
          </View>
        </View>
      )}

      {/* View on Solscan */}
      {mintAddress && (
        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => {
            Linking.openURL(`https://solscan.io/token/${mintAddress}`);
          }}
        >
          <Text style={styles.linkButtonText}>View on Solscan ↗</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a1a",
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  contentContainer: {
    paddingBottom: 32,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0a0a1a",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  backArrow: {
    color: "#fff",
    fontSize: 24,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 8,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#1a1a2e",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardLabel: {
    color: "#888",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  mintAddress: {
    color: "#9945FF",
    fontSize: 13,
    fontFamily: "monospace",
  },
  errorText: {
    color: "#FF6B6B",
    fontSize: 14,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  infoLabel: {
    color: "#888",
    fontSize: 14,
  },
  infoValue: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#2a2a3e",
  },
  linkButton: {
    backgroundColor: "#9945FF20",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  linkButtonText: {
    color: "#9945FF",
    fontSize: 14,
    fontWeight: "600",
  },
});