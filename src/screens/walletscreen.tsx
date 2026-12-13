import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,

} from "react-native";

const RPC = "https://api.mainnet-beta.solana.com";

const rpc = async (method: string, params: any[]) => {
  const res = await fetch(RPC, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const json = await res.json();
  if (json.error) throw new Error(json.error.message);
  return json.result;
};

const getBalance = async (addr: string) => {
  const result = await rpc("getBalance", [addr]);
  return result.value / 1_000_000_000;
};

const getTokens = async (addr: string) => {
  const result = await rpc("getTokenAccountsByOwner", [
    addr,
    { programId: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" },
    { encoding: "jsonParsed" },
  ]);
  return (result.value || [])
    .map((account: any) => ({
      mint: account.account.data.parsed.info.mint,
      amount: account.account.data.parsed.info.tokenAmount.uiAmount,
    }))
    .filter((token: any) => token.amount > 0);
};

const getTxns = async (addr: string) => {
  const signatures = await rpc("getSignaturesForAddress", [addr, { limit: 10 }]);
  return signatures.map((signature: any) => ({
    sig: signature.signature,
    time: signature.blockTime,
    ok: !signature.err,
  }));
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scrollView: { flex: 1 },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12 },
  button: { backgroundColor: "#512da8", padding: 14, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
  loader: { marginTop: 16 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginTop: 20, marginBottom: 8 },
  bodyText: { color: "#333", marginBottom: 8 },
  linkText: { color: "#512da8", marginBottom: 8 },
});


export function WalletScreen() {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState<number | null>(null);
  const [tokens, setTokens] = useState<any[]>([]);
  const [txns, setTxns] = useState<any[]>([]);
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
      Alert.alert("Lookup failed", error instanceof Error ? error.message : "Unable to load wallet data.");
    } finally {
      setLoading(false);
    }
  };

  
return (
  <SafeAreaView style={styles.container}>
    <StatusBar barStyle="dark-content" />

    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.content}
    >
    
      <Text style={styles.title}>
        SolScan 
      </Text>

      <Text style={styles.bodyText}>
        Explore any Solana wallet
      </Text>

  
      <TextInput
        style={styles.input}
        placeholder="Enter Solana wallet address"
        value={address}
        onChangeText={setAddress}
        autoCapitalize="none"
        autoCorrect={false}
      />

      {/* Search Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={searchAddress}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Searching..." : "Search Wallet"}
        </Text>
      </TouchableOpacity>

  
      {loading && (
        <ActivityIndicator
          size="large"
          color="#512da8"
          style={styles.loader}
        />
      )}

    
      {balance !== null && (
        <View>
          <Text style={styles.sectionTitle}>
            SOL Balance
          </Text>

          <Text style={styles.bodyText}>
            {balance.toFixed(4)} SOL
          </Text>
        </View>
      )}

      
      {tokens.length > 0 && (
        <View>
          <Text style={styles.sectionTitle}>
            Your Tokens
          </Text>

          {tokens.map((token, index) => (
            <View key={token.mint + index}>
              <Text style={styles.bodyText}>
                Mint: {token.mint}
              </Text>

              <Text style={styles.bodyText}>
                Amount: {token.amount}
              </Text>
            </View>
          ))}
        </View>
      )}

      
      {txns.length > 0 && (
        <View>
          <Text style={styles.sectionTitle}>
            Recent Transactions
          </Text>

          {txns.map((txn) => (
            <View key={txn.sig}>
              <Text style={styles.bodyText}>
                Signature: {txn.sig.slice(0, 20)}...
              </Text>

              <Text style={styles.bodyText}>
                Status: {txn.ok ? "Success" : "Failed"}
              </Text>

              <Text style={styles.bodyText}>
                Time: {txn.time
                  ? new Date(txn.time * 1000).toLocaleString()
                  : "Unavailable"}
              </Text>
            </View>
          ))}
        </View>
      )}

     
      {!loading && balance === null && tokens.length === 0 && txns.length === 0 && (
        <Text style={styles.bodyText}>
          Enter a wallet address to explore.
        </Text>
      )}

    </ScrollView>
  </SafeAreaView>
);
}