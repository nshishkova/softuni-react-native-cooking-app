import { isLocalFile, toSafeFileName } from "../utils/file.utils";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  ActivityIndicator,
  Alert,
  Switch,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useEffect, useState } from "react";
import colors from "../theme/colors";
import { recipeApi } from "../api";
import { getErrorMessage } from "../utils/error.utils";
import PhotoPicker from "../components/PhotoPicker";
import { File } from "expo-file-system";
import { parseLink } from "../utils/list.utils";
import { validateRecipe, hasErrors } from "../utils/validation.utils";
import useAuth from "../contexts/auth-context/useAuth";
import { CATEGORIES } from "../constants/categories";
import { Ionicons } from "@expo/vector-icons";

// Reusable form input
function Field({
  label,
  placeholder,
  value,
  onChangeText,
  multiline = false,
  keyboardType = "default",
  error,
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.input, multiline && styles.textArea, error && styles.inputError]}
        placeholder={placeholder}
        placeholderTextColor="#B6A9A8"
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        keyboardType={keyboardType}
        textAlignVertical={multiline ? "top" : "center"}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

export default function AddRecipeScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const headerHeight = useHeaderHeight();

  const isEdit = !!route?.params?.isEdit;
  const recipeId = route?.params?.recipeId;

  const [values, setValues] = useState({
    image_url: null,
    name: "",
    description: "",
    category: "Breakfast",
    prep_time: "",
    servings: "",
    ingredients: [],
    instructions: "",
    is_shared: true,
  });

  const [isLoadingRecipe, setIsLoadingRecipe] = useState(isEdit);
  const [loadError, setLoadError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  useEffect(() => {
    if (isEdit && recipeId) {
      const fetchRecipe = async () => {
        setIsLoadingRecipe(true);
        setLoadError(null);
        try {
          const recipe = await recipeApi.getById(recipeId);
          setValues({
            ...recipe,
            prep_time: String(recipe.prep_time ?? ""),
            servings: String(recipe.servings ?? ""),
            ingredients: parseLink(recipe.ingredients),
            instructions: parseLink(recipe.instructions).join("\n"),
            is_shared: recipe.is_shared ?? true,
          });
        } catch (error) {
          console.error("Failed to fetch recipe:", getErrorMessage(error));
          setLoadError(getErrorMessage(error));
        } finally {
          setIsLoadingRecipe(false);
        }
      };
      fetchRecipe();
    }
  }, [isEdit, recipeId, reloadKey]);

  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const categories = CATEGORIES;

  const [ingredientInput, setIngredientInput] = useState("");

  // Update form values
  const handleChange = (name, value) => {
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
    setErrors((prevErrors) => ({ ...prevErrors, [name]: undefined }));
  };

  // Add ingredient
  const handleAddIngredient = () => {
    const ingredient = ingredientInput.trim();

    if (!ingredient) return;

    setValues((prevValues) => ({
      ...prevValues,
      ingredients: [...prevValues.ingredients, ingredient],
    }));
    setErrors((prevErrors) => ({ ...prevErrors, ingredients: undefined }));

    setIngredientInput("");
  };

  // Remove ingredient
  const handleRemoveIngredient = (index) => {
    setValues((prevValues) => ({
      ...prevValues,
      ingredients: prevValues.ingredients.filter((_, i) => i !== index),
    }));
    setEditingIndex(null);
  };

  // Edit ingredient: the ingredient turns into a text field
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState("");

  const handleStartEditIngredient = (index) => {
    setEditingIndex(index);
    setEditingText(values.ingredients[index]);
  };

  const handleSaveIngredient = () => {
    const ingredient = editingText.trim();

    // An empty ingredient keeps its old text, use ✕ to delete it
    if (ingredient) {
      setValues((prevValues) => ({
        ...prevValues,
        ingredients: prevValues.ingredients.map((item, i) =>
          i === editingIndex ? ingredient : item
        ),
      }));
    }

    setEditingIndex(null);
  };

  // Save recipe
  const handleSave = async () => {
    const validationErrors = validateRecipe(values);
    setErrors(validationErrors);

    if (hasErrors(validationErrors)) return;

    setIsSaving(true);
    try {
      let imageUrl = values.image_url;

      if (isLocalFile(imageUrl)) {
        const file = new File(imageUrl);
        const fileName = `${toSafeFileName(values.name)}-${Date.now()}.jpg`;

        setIsUploadingImage(true);
        try {
          imageUrl = await recipeApi.saveImage(file, fileName);
        } finally {
          setIsUploadingImage(false);
        }
      }

      if (isEdit) {
        await recipeApi.update(recipeId, { ...values, image_url: imageUrl });
      } else {
        // Save who created the recipe, so it appears in their "My Recipes"
        await recipeApi.create({ ...values, image_url: imageUrl, user_id: user.id });
      }

      navigation.goBack();

      if (isEdit) {
        Alert.alert("Recipe updated", `"${values.name.trim()}" was updated successfully.`);
      } else {
        Alert.alert("Recipe created", `"${values.name.trim()}" was added successfully.`);
      }
    } catch (error) {
      console.error("Failed to save recipe:", getErrorMessage(error));
      Alert.alert("Could not save recipe", getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoadingRecipe || loadError) {
    return (
      <View style={styles.screen}>
        <View style={styles.stateBox}>
          {isLoadingRecipe ? (
            <>
              <ActivityIndicator size="large" color={colors.coralDark} />
              <Text style={styles.stateText}>Loading recipe...</Text>
            </>
          ) : (
            <>
              <Text style={styles.stateError}>Could not load recipe.</Text>
              <Text style={styles.stateText}>{loadError}</Text>
              <Pressable
                style={styles.retryButton}
                onPress={() => setReloadKey((prev) => prev + 1)}
              >
                <Text style={styles.saveText}>Try again</Text>
              </Pressable>
            </>
          )}
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.kicker}>SHARE SOMETHING DELICIOUS</Text>

        <Text style={styles.title}>
          {isEdit ? "Edit your recipe" : "Create a recipe"} <Text>🍒</Text>
        </Text>

        <Text style={styles.subtitle}>
          Every good recipe has a story. Let's add yours!
        </Text>

        <Text style={styles.label}>Recipe photo</Text>

        <PhotoPicker
          uri={values.image_url}
          onChange={(uri) => handleChange("image_url", uri)}
          uploading={isUploadingImage}
        />

        {/* <Field
        label="Image URL"
        placeholder="e.g. https://example.com/photo.jpg"
        value={values.image_url}
        onChangeText={(text) => handleChange("image_url", text)}
      /> */}

        <Field
          label="Recipe name"
          placeholder="e.g. Creamy tomato pasta"
          value={values.name}
          onChangeText={(text) => handleChange("name", text)}
          error={errors.name}
        />

        <Field
          label="Description"
          placeholder="Tell us a little about your dish..."
          value={values.description}
          onChangeText={(text) => handleChange("description", text)}
          multiline
        />

        <Text style={styles.label}>Category</Text>

        <Pressable
          style={styles.select}
          onPress={() => setIsCategoryOpen((prev) => !prev)}
        >
          <Text
            style={[
              styles.categoryText,
              !values.category && styles.categoryPlaceholder,
            ]}
          >
            {values.category || "Choose a category"}
          </Text>

          <Text style={styles.chevron}>{isCategoryOpen ? "⌃" : "⌄"}</Text>
        </Pressable>

        {isCategoryOpen && (
          <View style={styles.categoryList}>
            {categories.map((category) => (
              <Pressable
                key={category}
                style={styles.categoryOption}
                onPress={() => {
                  handleChange("category", category);
                  setIsCategoryOpen(false);
                }}
              >
                <Text style={styles.categoryOptionText}>{category}</Text>
              </Pressable>
            ))}
          </View>
        )}
        <View style={styles.twoColumns}>
          <View style={styles.half}>
            <Field
              label="Prep time"
              placeholder="25 min"
              value={values.prep_time}
              onChangeText={(text) => handleChange("prep_time", text)}
              error={errors.prep_time}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.half}>
            <Field
              label="Servings"
              placeholder="2 people"
              value={values.servings}
              onChangeText={(text) => handleChange("servings", text)}
              error={errors.servings}
              keyboardType="numeric"
            />
          </View>
        </View>

        <Text style={styles.label}>Ingredients</Text>

        <View style={styles.input}>
          <TextInput
            style={styles.ingredientInput}
            placeholder="Add ingredients..."
            placeholderTextColor="#B6A9A8"
            value={ingredientInput}
            onChangeText={setIngredientInput}
            onSubmitEditing={handleAddIngredient}
            returnKeyType="done"
          />
        </View>

        {errors.ingredients ? (
          <Text style={styles.errorText}>{errors.ingredients}</Text>
        ) : null}

        <Pressable style={styles.addLine} onPress={handleAddIngredient}>
          <Text style={styles.addLineText}>＋ Add another ingredient</Text>
        </Pressable>

        {values.ingredients.map((ingredient, index) =>
          index === editingIndex ? (
            <View key={index} style={[styles.ingredientItem, styles.ingredientEditing]}>
              <TextInput
                style={styles.ingredientInput}
                value={editingText}
                onChangeText={setEditingText}
                onSubmitEditing={handleSaveIngredient}
                returnKeyType="done"
                autoFocus
              />

              <View style={styles.ingredientActions}>
                <Pressable onPress={handleSaveIngredient} hitSlop={6}>
                  <Ionicons name="checkmark" size={19} color="#008800" />
                </Pressable>
                <Pressable onPress={() => setEditingIndex(null)} hitSlop={6}>
                  <Ionicons name="close" size={19} color={colors.textSecondary} />
                </Pressable>
              </View>
            </View>
          ) : (
            <View key={index} style={styles.ingredientItem}>
              <Pressable style={styles.ingredientTextWrap} onPress={() => handleStartEditIngredient(index)}>
                <Text style={styles.ingredientText}>{ingredient}</Text>
              </Pressable>

              <View style={styles.ingredientActions}>
                <Pressable onPress={() => handleStartEditIngredient(index)} hitSlop={6}>
                  <Ionicons name="pencil-outline" size={16} color={colors.textSecondary} />
                </Pressable>
                <Pressable onPress={() => handleRemoveIngredient(index)} hitSlop={6}>
                  <Text style={styles.removeIngredient}>✕</Text>
                </Pressable>
              </View>
            </View>
          )
        )}

        <Field
          label="Cooking instructions"
          placeholder="Step by step, how do we make it?"
          value={values.instructions}
          onChangeText={(text) => handleChange("instructions", text)}
          error={errors.instructions}
          multiline
        />

        <View style={styles.switchRow}>
          <View>
            <Text style={styles.switchTitle}>Share with community</Text>
            <Text style={styles.switchSubtitle}>
              Let everyone discover your recipe
            </Text>
          </View>

          <Switch
            value={values.is_shared}
            onValueChange={(value) => handleChange("is_shared", value)}
            trackColor={{ false: colors.border, true: colors.coral }}
            thumbColor="#FFFFFF"
            ios_backgroundColor={colors.border}
          />
        </View>

        <Pressable
          style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={isSaving}
        >
          {isSaving ? (
            <View style={styles.savingRow}>
              <ActivityIndicator color="#FFFFFF" />
              <Text style={styles.saveText}>
                {isUploadingImage ? "Uploading photo..." : "Saving recipe..."}
              </Text>
            </View>
          ) : (
            <Text style={styles.saveText}>
              {isEdit ? "Update recipe" : "＋ Create recipe"}
            </Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20 },

  kicker: {
    color: colors.coralDark,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.2,
  },

  title: {
    color: colors.text,
    fontSize: 27,
    fontWeight: "900",
    marginTop: 7,
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 6,
    marginBottom: 23,
  },

  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 9,
    marginTop: 15,
  },

  upload: {
    height: 145,
    borderRadius: 20,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colors.coral,
    backgroundColor: colors.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
  },

  uploadEmoji: { fontSize: 30, marginBottom: 7 },
  uploadTitle: { color: colors.text, fontSize: 13, fontWeight: "800" },
  uploadHint: { color: colors.textSecondary, fontSize: 11, marginTop: 5 },

  fieldWrap: { marginTop: 4 },

  input: {
    minHeight: 49,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    justifyContent: "center",
    color: colors.text,
    fontSize: 12,
  },

  inputError: {
    borderColor: "#D9534F",
  },

  errorText: {
    color: "#D9534F",
    fontSize: 10,
    marginTop: 5,
  },

  textArea: {
    minHeight: 95,
    justifyContent: "flex-start",
    paddingTop: 14,
  },

  select: {
    height: 49,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  categoryInput: {
    flex: 1,
    color: colors.text,
    fontSize: 12,
  },

  chevron: { color: colors.coralDark, fontSize: 20 },

  twoColumns: { flexDirection: "row", gap: 12 },
  half: { flex: 1 },

  ingredientInput: {
    flex: 1,
    color: colors.text,
    fontSize: 12,
    paddingVertical: 0,
  },

  addLine: {
    alignSelf: "flex-start",
    paddingVertical: 12,
  },

  addLineText: {
    color: colors.coralDark,
    fontSize: 12,
    fontWeight: "800",
  },

  ingredientItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 7,
  },

  ingredientEditing: { borderColor: colors.coral },

  ingredientTextWrap: { flex: 1 },

  ingredientText: {
    color: colors.text,
    fontSize: 12,
  },

  ingredientActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginLeft: 10,
  },

  removeIngredient: {
    color: colors.coralDark,
    fontSize: 15,
    paddingHorizontal: 5,
  },

  switchRow: {
    backgroundColor: colors.greenSoft,
    borderRadius: 16,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
  },

  switchTitle: { color: colors.text, fontWeight: "800", fontSize: 13 },
  switchSubtitle: { color: colors.textSecondary, fontSize: 10, marginTop: 4 },





  saveButton: {
    backgroundColor: "#E9826B",
    borderRadius: 16,
    padding: 17,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 22,
    marginBottom: 20,
  },

  savingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  saveButtonDisabled: {
    opacity: 0.7,
  },

  stateBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    gap: 8,
  },

  stateText: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: "center",
  },

  stateError: {
    color: "#D9534F",
    fontSize: 14,
    fontWeight: "800",
    textAlign: "center",
  },

  retryButton: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 14,
    backgroundColor: "#E9826B",
  },

  saveText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  categoryText: {
    color: colors.text,
    fontSize: 12,
  },

  categoryPlaceholder: {
    color: "#B6A9A8",
  },

  categoryList: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    marginTop: 6,
    overflow: "hidden",
  },

  categoryOption: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  categoryOptionText: {
    color: colors.text,
    fontSize: 12,
  },
});
