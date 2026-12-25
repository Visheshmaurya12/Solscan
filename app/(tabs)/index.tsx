import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const RPC = "https://api.mainnet-beta.solana.com";

interface TokenAccount {
  mint: string;
  amount: number;
}

interface TransactionItem {
  sig: string;
  time: number | null;
  ok: boolean;
}

const rpc = async (method: string, params: unknown[]) => {
  const res = await fetch(RPC, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  if (!res.ok) {
    throw new Error(`RPC request failed (${res.status})`);
  }
  const json = await res.json();
  if (json.error) throw new Error(json.error.message);
  return json.result;
};

const getBalance = async (addr: string): Promise<number> => {
  const result = await rpc("getBalance", [addr]);
  return result.value / 1_000_000_000;
};

const getTokens = async (addr: string): Promise<TokenAccount[]> => {
  const result = await rpc("getTokenAccountsByOwner", [
    addr,
    { programId: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" },
    { encoding: "jsonParsed" },
  ]);
  return (result.value || [])
    .map((account: any) => ({
      mint: account.account.data.parsed.info.mint as string,
      amount: Number(account.account.data.parsed.info.tokenAmount.uiAmount ?? 0),
    }))
    .filter((token: TokenAccount) => token.amount > 0);
};

const getTxns = async (addr: string): Promise<TransactionItem[]> => {
  const signatures = await rpc("getSignaturesForAddress", [addr, { limit: 10 }]);
  return signatures.map((signature: any) => ({
    sig: signature.signature as string,
    time: (signature.blockTime as number | null) ?? null,
    ok: !signature.err,
  }));
};

const shortenAddress = (value: string, head = 6, tail = 4) => {
  if (value.length <= head + tail + 3) return value;
  return `${value.slice(0, head)}...${value.slice(-tail)}`;
};

export default function WalletScreen() {
  const router = useRouter();
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState<number | null>(null);
  const [tokens, setTokens] = useState<TokenAccount[]>([]);
  const [txns, setTxns] = useState<TransactionItem[]>([]);
  const [loading, setLoading] = useState(false);

  const searchAddress = async () => {
    const account = address.trim();
    if (!account) {
      Alert.alert("Missing address", "Enter a Solana wallet address.");
      return;
    }

    setLoading(true);
    setBalance(null);
    setTokens([]);
    setTxns([]);
    try {
      const [nextBalance, nextTokens, nextTxns] = await Promise.all([
        getBalance(account),
        getTokens(account),
        getTxns(account),
      ]);
      setBalance(nextBalance);
      setTokens(nextTokens);
      setTxns(nextTxns);
    } catch (error) {
      Alert.alert(
        "Lookup failed",
        error instanceof Error ? error.message : "Unable to load wallet data."
      );
    } finally {
      setLoading(false);
    }
  };

  const hasResults = balance !== null || tokens.length > 0 || txns.length > 0;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>SolScan</Text>
          <Text style={styles.subtitle}>Explore any Solana wallet</Text>
        </View>

        <View style={styles.searchCard}>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Enter Solana wallet address"
              placeholderTextColor="#6B7280"
              value={address}
              onChangeText={setAddress}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              onSubmitEditing={searchAddress}
            />
            {address.length > 0 && (
              <TouchableOpacity
                style={styles.clearBtn}
                onPress={() => setAddress("")}
                accessibilityLabel="Clear address"
              >
                <Text style={styles.clearBtnText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={searchAddress}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Searching..." : "Search Wallet"}
            </Text>
          </TouchableOpacity>
        </View>

        {loading && (
          <View style={styles.loaderWrap}>
            <ActivityIndicator size="large" color="#14F195" />
            <Text style={styles.loaderText}>Fetching on-chain data...</Text>
          </View>
        )}

        {balance !== null && (
          <View style={styles.balanceCard}>
            <View style={styles.balanceHeader}>
              <View style={styles.solBadge}>
                <Text style={styles.solBadgeText}>SOL</Text>
              </View>
              <Text style={styles.balanceLabel}>SOL Balance</Text>
            </View>
            <Text style={styles.balanceValue}>{balance.toFixed(4)} SOL</Text>
          </View>
        )}

        {tokens.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Your Tokens</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countBadgeText}>{tokens.length}</Text>
              </View>
            </View>

            <View style={styles.listCard}>
              {tokens.map((token, index) => (
                <TouchableOpacity
                  key={token.mint + index}
                  style={[
                    styles.listRow,
                    index < tokens.length - 1 && styles.listRowBorder,
                  ]}
                  onPress={() => router.push(`/token/${token.mint}`)}
                >
                  <View style={styles.tokenLeft}>
                    <View style={styles.tokenAvatar}>
                      <Text style={styles.tokenAvatarText}>
                        {token.mint.slice(0, 2).toUpperCase()}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.rowPrimary}>
                        {shortenAddress(token.mint)}
                      </Text>
                      <Text style={styles.rowSecondary}>SPL Token Mint</Text>
                    </View>
                  </View>
                  <Text style={styles.tokenAmount}>{token.amount}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {txns.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Transactions</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countBadgeText}>{txns.length}</Text>
              </View>
            </View>

            <View style={styles.listCard}>
              {txns.map((txn, index) => (
                <View
                  key={txn.sig}
                  style={[
                    styles.listRow,
                    index < txns.length - 1 && styles.listRowBorder,
                  ]}
                >
                  <View style={styles.txnLeft}>
                    <Text style={styles.rowPrimary}>
                      {shortenAddress(txn.sig, 10, 6)}
                    </Text>
                    <Text style={styles.rowSecondary}>
                      {txn.time
                        ? new Date(txn.time * 1000).toLocaleString()
                        : "Time unavailable"}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.statusPill,
                      txn.ok ? styles.statusSuccess : styles.statusFailed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        txn.ok
                          ? styles.statusSuccessText
                          : styles.statusFailedText,
                      ]}
                    >
                      {txn.ok ? "Success" : "Failed"}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {!loading && !hasResults && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>◎</Text>
            <Text style={styles.emptyTitle}>No wallet loaded</Text>
            <Text style={styles.emptySubtitle}>
              Enter a Solana wallet address above to inspect its SOL balance,
              tokens, and recent transactions.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D12",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 4,
  },
  searchCard: {
    backgroundColor: "#1A1A24",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#2A2A35",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111118",
    borderWidth: 1,
    borderColor: "#2A2A35",
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    paddingVertical: 14,
  },
  clearBtn: {
    padding: 6,
    marginLeft: 6,
  },
  clearBtnText: {
    color: "#6B7280",
    fontSize: 14,
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#14F195",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonText: {
    color: "#000000",
    fontSize: 16,
    fontWeight: "700",
  },
  loaderWrap: {
    marginTop: 28,
    alignItems: "center",
    gap: 10,
  },
  loaderText: {
    color: "#9CA3AF",
    fontSize: 14,
  },
  balanceCard: {
    backgroundColor: "#1A1A24",
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#2A2A35",
  },
  balanceHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  solBadge: {
    backgroundColor: "#9945FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  solBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  balanceLabel: {
    color: "#9CA3AF",
    fontSize: 14,
    fontWeight: "500",
  },
  balanceValue: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  countBadge: {
    backgroundColor: "#252530",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  countBadgeText: {
    color: "#14F195",
    fontSize: 12,
    fontWeight: "700",
  },
  listCard: {
    backgroundColor: "#1A1A24",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#2A2A35",
    overflow: "hidden",
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  listRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#252530",
  },
  tokenLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  tokenAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#252530",
    alignItems: "center",
    justifyContent: "center",
  },
  tokenAvatarText: {
    color: "#14F195",
    fontSize: 12,
    fontWeight: "700",
  },
  txnLeft: {
    flex: 1,
    marginRight: 12,
  },
  rowPrimary: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  rowSecondary: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 3,
  },
  tokenAmount: {
    color: "#14F195",
    fontSize: 15,
    fontWeight: "700",
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  statusSuccess: {
    backgroundColor: "rgba(20, 241, 149, 0.14)",
  },
  statusFailed: {
    backgroundColor: "rgba(248, 113, 113, 0.14)",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  statusSuccessText: {
    color: "#14F195",
  },
  statusFailedText: {
    color: "#F87171",
  },
  emptyCard: {
    marginTop: 24,
    backgroundColor: "#1A1A24",
    borderRadius: 20,
    padding: 28,
    borderWidth: 1,
    borderColor: "#2A2A35",
    alignItems: "center",
  },
  emptyIcon: {
    color: "#9945FF",
    fontSize: 32,
    marginBottom: 10,
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
  },
  emptySubtitle: {
    color: "#9CA3AF",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
});

