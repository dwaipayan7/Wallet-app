import { useCallback, useState } from "react";
import { Alert } from "react-native";
import {APP_URL} from "../constants/api"

export const useTransactions = (userId) => {
  // const APP_URL = "https://backend-transaction-app.onrender.com/api/transactions";

  const [transaction, setTransaction] = useState([]);
  const [summary, setSummary] = useState({ balance: 0, income: 0, expenses: 0 });
  const [isLoading, setIsLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    try {
      const response = await fetch(`${APP_URL}/${userId}`);
      const data = await response.json();
      console.log("Fetched Transactions: ", data);
      setTransaction(data);
    } catch (error) {
      console.log("Error fetching transactions:", error);
    }
  }, [userId]);

  const fetchSummary = useCallback(async () => {
    try {
      const response = await fetch(`${APP_URL}/summary/${userId}`);
      const data = await response.json();
      console.log("Fetched Summary: ", data);
      setSummary(data);
    } catch (error) {
      console.log("Error fetching summary:", error);
    }
  }, [userId]);

  const loadData = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true);
    try {
      await Promise.all([fetchTransactions(), fetchSummary()]);
    } catch (error) {
      console.log("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchTransactions, fetchSummary, userId]);

  const deleteTransactions = async (id) => {
    try {
      const response = await fetch(`${APP_URL}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete transaction");

      await loadData(); // ensure refresh
      Alert.alert("Success", "Transaction deleted");
    } catch (error) {
      console.log("Error deleting:", error);
      Alert.alert("Error", error.message);
    }
  };

  return { transaction, isLoading, deleteTransactions, loadData, summary };
};
