import { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  StyleSheet,
  Pressable,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import SectionHeader from '../components/SectionHeader';
import colors from '../theme/colors';
import { shoppingListApi } from '../api';
import useAuth from '../contexts/auth-context/useAuth';
import { getErrorMessage } from '../utils/error.utils';
import { groupShoppingItems } from '../utils/shopping.utils';

export default function ShoppingListScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [newItem, setNewItem] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const fetchItems = async () => {
    setError(null);
    try {
      const data = await shoppingListApi.getAll(user.id);
      setItems(data);
    } catch (err) {
      console.error('Failed to fetch shopping list:', getErrorMessage(err));
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  // Reload when the tab is opened, the Meal Planner may have added items
  useFocusEffect(
    useCallback(() => {
      fetchItems();
    }, [user?.id])
  );

  const refreshHandler = async () => {
    setRefreshing(true);
    await fetchItems();
    setRefreshing(false);
  };

  const retryHandler = () => {
    setIsLoading(true);
    fetchItems();
  };

  const addHandler = async () => {
    const name = newItem.trim();

    if (!name || isAdding) return;

    setIsAdding(true);
    try {
      const item = await shoppingListApi.add(user.id, name);
      setItems((prev) => [...prev, item]);
      setNewItem('');
    } catch (err) {
      Alert.alert('Could not add item', getErrorMessage(err));
    } finally {
      setIsAdding(false);
    }
  };

  // Tick the item straight away, undo it if the request fails
  const toggleHandler = async (item) => {
    const isChecked = !item.is_checked;
    const update = (checked) =>
      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, is_checked: checked } : i)));

    update(isChecked);
    try {
      await shoppingListApi.setChecked(item.id, isChecked);
    } catch (err) {
      update(!isChecked);
      Alert.alert('Could not update item', getErrorMessage(err));
    }
  };

  const removeHandler = async (item) => {
    try {
      await shoppingListApi.remove(item.id);
      setItems((prev) => prev.filter((i) => i.id !== item.id));
    } catch (err) {
      Alert.alert('Could not remove item', getErrorMessage(err));
    }
  };

  const clearBoughtHandler = () => {
    Alert.alert('Clear bought items', `Remove the ${checkedCount} items you already bought?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: async () => {
          try {
            await shoppingListApi.removeChecked(user.id);
            setItems((prev) => prev.filter((i) => !i.is_checked));
          } catch (err) {
            Alert.alert('Could not clear items', getErrorMessage(err));
          }
        },
      },
    ]);
  };

  const checkedCount = items.filter((item) => item.is_checked).length;
  const progress = items.length ? checkedCount / items.length : 0;
  const groups = groupShoppingItems(items);

  const renderList = () => {
    if (isLoading) {
      return <ActivityIndicator size="large" color={colors.coralDark} style={styles.stateBox} />;
    }

    if (error) {
      return (
        <View style={styles.stateBox}>
          <Text style={styles.errorText}>Could not load your shopping list.</Text>
          <Text style={styles.stateText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={retryHandler}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      );
    }

    if (!items.length) {
      return (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Your list is empty 🧺</Text>
          <Text style={styles.emptyText}>
            Add items above, or add the ingredients of your planned meals from the Meal Planner.
          </Text>
          <Pressable onPress={() => navigation.navigate('MealPlanner')}>
            <Text style={styles.emptyLink}>Open meal planner ›</Text>
          </Pressable>
        </View>
      );
    }

    return groups.map((group) => (
      <View key={group.key} style={styles.group}>
        <SectionHeader title={group.title} />
        <View style={styles.groupCard}>
          {group.items.map((item, index) => (
            <View key={item.id} style={[styles.item, index > 0 && styles.divider]}>
              <Pressable style={styles.itemLeft} onPress={() => toggleHandler(item)} hitSlop={4}>
                <Ionicons
                  name={item.is_checked ? 'checkbox' : 'square-outline'}
                  size={22}
                  color={item.is_checked ? colors.coral : '#D9BFB4'}
                />
                <Text style={[styles.itemName, item.is_checked && styles.itemChecked]}>
                  {item.name}
                </Text>
              </Pressable>
              <Pressable onPress={() => removeHandler(item)} hitSlop={8}>
                <Ionicons name="close" size={18} color={colors.textSecondary} />
              </Pressable>
            </View>
          ))}
        </View>
      </View>
    ));
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refreshHandler} />}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader title="Shopping List" subtitle="YOUR LITTLE MARKET LIST" />

      <View style={styles.summary}>
        <View>
          <Text style={styles.summaryLabel}>SHOPPING</Text>
          <Text style={styles.summaryTitle}>Your shopping basket</Text>
          <Text style={styles.summarySub}>
            {checkedCount} of {items.length} items bought
          </Text>
        </View>
        <Ionicons name="basket-outline" size={39} color={colors.coral} />
      </View>
      <View style={styles.progress}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>

      <View style={styles.input}>
        <TextInput
          placeholder="Add an item to your list..."
          placeholderTextColor={colors.textSecondary}
          style={styles.inputText}
          value={newItem}
          onChangeText={setNewItem}
          onSubmitEditing={addHandler}
          returnKeyType="done"
          submitBehavior="submit"
        />
        <Pressable
          style={[styles.addButton, !newItem.trim() && styles.disabled]}
          onPress={addHandler}
          disabled={!newItem.trim() || isAdding}
          accessibilityLabel="Add item"
        >
          {isAdding ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Ionicons name="add" size={20} color="#FFFFFF" />
          )}
        </Pressable>
      </View>

      {renderList()}

      {checkedCount > 0 ? (
        <Pressable style={styles.clearButton} onPress={clearBoughtHandler}>
          <Ionicons name="trash-outline" size={16} color={colors.coralDark} />
          <Text style={styles.clearText}>Clear bought items ({checkedCount})</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 17, paddingBottom: 30 },
  summary: { backgroundColor: colors.peachLight, borderRadius: 21, padding: 17, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 11 },
  summaryLabel: { color: colors.coral, fontSize: 8, fontWeight: '900', letterSpacing: 1 },
  summaryTitle: { color: colors.text, fontSize: 17, fontWeight: '900', marginTop: 5 },
  summarySub: { color: colors.textSecondary, fontSize: 10, marginTop: 5 },
  progress: { height: 6, borderRadius: 8, backgroundColor: '#F1DED5', marginBottom: 16, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.coral, borderRadius: 8 },
  input: { height: 48, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, paddingLeft: 13, paddingRight: 7, marginBottom: 22, flexDirection: 'row', alignItems: 'center' },
  inputText: { flex: 1, color: colors.text, fontSize: 12 },
  addButton: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' },
  disabled: { opacity: 0.4 },
  group: { marginBottom: 19 },
  groupCard: { backgroundColor: colors.surface, borderRadius: 18, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 13 },
  item: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 10 },
  divider: { borderTopWidth: 1, borderTopColor: '#F6EAE4' },
  itemLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  itemName: { flex: 1, color: colors.text, fontSize: 12, fontWeight: '700' },
  itemChecked: { color: colors.textSecondary, textDecorationLine: 'line-through', fontWeight: '500' },
  clearButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 13, borderRadius: 15, backgroundColor: colors.pinkSoft },
  clearText: { color: colors.coralDark, fontSize: 12, fontWeight: '800' },
  empty: { backgroundColor: colors.peachLight, borderRadius: 19, padding: 16 },
  emptyTitle: { color: colors.text, fontWeight: '800', fontSize: 13 },
  emptyText: { color: colors.textSecondary, fontSize: 11, lineHeight: 17, marginTop: 6 },
  emptyLink: { color: colors.coralDark, fontSize: 12, fontWeight: '800', marginTop: 12 },
  stateBox: { alignItems: 'center', paddingVertical: 20, gap: 8 },
  stateText: { color: colors.textSecondary, fontSize: 12, textAlign: 'center' },
  errorText: { color: '#D9534F', fontSize: 13, fontWeight: '800', textAlign: 'center' },
  retryButton: { backgroundColor: colors.coral, borderRadius: 14, paddingVertical: 9, paddingHorizontal: 20 },
  retryText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
});
