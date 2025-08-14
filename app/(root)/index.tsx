import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect } from "react";
import { SignedIn, SignedOut, useUser } from "@clerk/clerk-expo";
import { Link, useRouter } from "expo-router";
import { SignOutButton } from "../../components/SignOutButton";
import { useTransactions } from "@/hooks/useTransactions";
import PageLoader from "../../components/PageLoader";
import { styles } from "../../assets/styles/home.styles";
import { Ionicons } from "@expo/vector-icons";
import BalanceCard from "@/components/BalanceCard";
import TransactionItem from "@/components/TransactionItem";
import NoTransactionsFound from "@/components/NoTransactionsFound";
const index = () => {
  const { user } = useUser();
  const { transaction, summary, isLoading, loadData, deleteTransactions } =
    useTransactions(user?.id);

  const router = useRouter();

  const handleDelete = (id) => {
    Alert.alert("Delete Transaction", "Are you sure you want to delete this transaction?", [
      {text: "Cancel", style: "cancel"},
      {text: "OK", style: 'destructive' ,onPress: () => deleteTransactions(id)},
    ])
  }

  useEffect(() => {
    loadData();
  }, [loadData]);

  console.log(user?.id);

  console.log("====================================");
  console.log("Transactions: ", transaction);
  console.log("Transactions: ", summary);
  console.log("====================================");

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* {Header} */}

        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={require("../../assets/images/logo.png")}
              style={styles.headerLogo}
              resizeMode="contain"
            />

            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>Welcome</Text>
              <Text style={styles.usernameText}>
                {user?.emailAddresses[0]?.emailAddress.split("@")[0]}
              </Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => router.push("/create")}
            >
              <Ionicons name="add" size={20} color="#FFF" />
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
            <SignOutButton />
          </View>
        </View>

        {/* {balance card} */}

        <BalanceCard summary={summary} />

        <View style={styles.transactionsHeaderContainer}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
        </View>
      </View>

      <FlatList
        style={styles.transactionsList}
        data={transaction}
        contentContainerStyle={styles.transactionsListContent}
        renderItem={({ item }) => (
          <TransactionItem item={item} onDelete={() => handleDelete(item)} />
        )}
        ListEmptyComponent={<NoTransactionsFound/>}
      />
    </View>
  );
};

export default index;
