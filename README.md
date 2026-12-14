# Foodie

Foodie is my project for the SoftUni React Native Regular Exam 2026.

It's a mobile cooking app where people share their favorite recipes. You can browse the recipes other people shared, search them and filter them by category. You can also add your own recipes with a photo from the camera or the gallery, and decide if a recipe is shared with everyone or kept private.

## 📱 Download the APK

**APK (Android):** https://github.com/nshishkova/softuni-react-native-cooking-app/releases/tag/v1.0.0

Also available on Expo: https://expo.dev/accounts/nshishkovas-team/projects/softuni-react-native-cooking-app/builds/8e3aacdc-ae92-48cd-b071-6a183bbaeee7

Download the file on an Android phone, open it and allow installing apps from unknown sources if the phone asks.

**GitHub:** https://github.com/nshishkova/softuni-react-native-cooking-app

## Try It Out

Register your own account in the app. There is no email confirmation, so you're logged in straight away.

To check that private recipes and editing really belong to their owner, register a second account. You will see the shared recipes of the first account in **Home** and **Discover**, but not its private ones, and you can't edit or delete them.

### Sample recipe

Use these values on the **Add Recipe** screen to test creating a recipe.

| Field | Value |
|---|---|
| Recipe name | `Fluffy Banana Pancakes` |
| Description | `Soft and fluffy pancakes made with ripe bananas.` |
| Category | `Breakfast` |
| Prep time | `20` |
| Servings | `4` |
| Share with community | On |

**Ingredients** (add them one by one):

```text
2 ripe bananas
2 eggs
200 ml milk
150 g flour
1 tsp baking powder
Pinch of salt
```

**Cooking instructions** (one step per line):

```text
Mash the bananas in a large bowl until smooth.
Whisk in the eggs and milk.
Add the flour, baking powder and salt and stir until just combined.
Cook small pancakes for 2 minutes on each side until golden.
```

## Built With

- React Native 0.88 and Expo SDK 58
- React Navigation 7 (stack and bottom tabs)
- Supabase (database, login and photo storage), used through its REST API with Axios
- Expo Image Picker (camera and gallery)
- Expo Secure Store (saving the login on the phone)
- React Native Gesture Handler and Reanimated (swipe for quick edit or delete)
- EAS Build (building the APK)

---

# How to Run It

1. Clone the project and open the folder:

   ```bash
   git clone https://github.com/nshishkova/softuni-react-native-cooking-app.git
   cd softuni-react-native-cooking-app
   ```

2. Install the packages:

   ```bash
   npm install
   ```

3. Add the Supabase settings. Copy `.env.local.example` to a new file called `.env.local` and fill in the real values:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
   EXPO_PUBLIC_SUPABASE_KEY=your_supabase_publishable_key
   ```

   `.env.local` is never committed to Git.

4. Start the app:

   ```bash
   npx expo start
   ```

   Then open it on your phone:
   - **Android emulator:** press `a`
   - **Real phone:** the project has `expo-dev-client`, so the easiest way is to install the APK above. You can also make your own development build with `npx expo run:android`.

Other useful commands:

| Command | What it does |
|---|---|
| `npx expo start` | Starts the development server |
| `npx expo run:android` | Builds and runs the app on an Android emulator or a connected phone |
| `npx expo-doctor` | Checks the project for dependency problems |
| `npx eas-cli build -p android --profile preview` | Builds the APK in the cloud with EAS |

### Building the APK

The APK is built with EAS. `.env.local` is not uploaded to EAS, so the two Supabase values are saved as EAS environment variables for the `preview` profile:

```bash
npx eas-cli env:set --environment preview --name EXPO_PUBLIC_SUPABASE_URL --value "your_url" --visibility plaintext
npx eas-cli env:set --environment preview --name EXPO_PUBLIC_SUPABASE_KEY --value "your_key" --visibility plaintext
npx eas-cli build -p android --profile preview
```

---

# Functional Guide

## 1. Project Overview

**Application Name:** Foodie

**Category / Topic:** Food & Cooking – recipes

**Main Purpose:**
Foodie is a pocket recipe book for home cooks. You can keep all your recipes in one place, with a photo, ingredients and step-by-step instructions, and share the ones you like with other people. When you don't know what to cook, you can look through the recipes others shared and search them by name or category.

---

## 2. User Access & Permissions

### Guest (Not Authenticated)

- **Available screens:** only **Login** and **Register**
- **What they can do:** create an account or log in. All other screens are hidden until you log in.

### Authenticated User

- **Main sections (tabs):** **Home**, **Discover**, **Meal Planner**, **Shopping** and **Profile**
- **Details screens:** **Recipe Details** (opened from Home, Discover or My Recipes) and **My Recipes** (opened from Profile)
- **Create / Edit / Delete:**
  - Anyone logged in can add a recipe from Home (**Add Your Own Recipe**) or from My Recipes (**Add new recipe**).
  - Only the owner can edit or delete a recipe, with the **Edit** and **Delete** buttons under the title in **Recipe Details**. In **My Recipes** there is also a shortcut: swipe a recipe to the left to see **Edit** and **Delete**.
  - The **Share with community** switch decides who sees the recipe: shared recipes are visible to everyone in Home and Discover, private recipes only in your My Recipes.

---

## 3. Authentication & Session Handling

### Authentication Flow

1. **When the app starts:** it shows a loading spinner while it reads the saved login from Secure Store.
2. **How the app knows you're logged in:** the login data lives in `AuthContext`. Any screen can get it with the `useAuth` hook. If there is a saved session with a login token, the app opens the main tabs, otherwise it opens Login.
3. **After login or register:** Supabase sends back a login token, a refresh token and the user's data. The app saves them and opens the Home screen, where it greets you by name (*"Good morning, Ana! ☀️"*). When you register, your name is saved in Supabase too.
4. **On logout:** you confirm in a pop-up, the app tells Supabase to end the session, deletes the saved login and shows the Login screen again.

### Session Persistence

- **Where the session is stored:** in **Expo Secure Store** (encrypted storage on the phone, not AsyncStorage), using my own hook `useSecureState`. It works like `useState`, but it also saves the value in Secure Store.
- **After closing and opening the app:** the hook reads the saved login when the app starts, so you are logged in automatically.
- **Staying logged in:** the Supabase login token is valid for one hour. Shortly before it runs out, the API client (`api/api.js`) uses the refresh token to get a new one and saves it, so you stay logged in. If a request is still rejected, the app gets a new token and tries once more.
- **When the login can't be renewed** (for example, you logged out on another device): the app logs you out and shows *"Your login has expired. Please log in again."* If there is just no internet, you stay logged in.

---

## 4. Navigation Structure

### Root Navigation Logic

`RootNavigator` is a **Stack Navigator**. It checks `isAuthenticated` from `AuthContext`:

- **Not logged in:** it shows only `AuthNavigator` (Login and Register).
- **Logged in:** it shows the main tabs and the other app screens.

The protected screens are not registered at all when nobody is logged in, so there is no way to open them without a token.

### Main Navigation

The main part of the app is a **Bottom Tab Navigator** with 5 tabs:

| Tab | What it shows |
|---|---|
| **Home** | Greeting, search, a button to add a recipe, categories, the latest shared recipes and the food diary (today's planned meals) |
| **Discover** | All shared recipes with search and category filter |
| **Meal Planner** | A week calendar with the meals you planned for each day |
| **Shopping** | Your shopping list: add items, tick what you bought, clear bought items |
| **Profile** | Your name, email, number of recipes, favorites and planned meals, My Recipes, Favorites and Log Out |

### Nested Navigation

Yes, there are 3 navigators nested inside each other:

```text
RootNavigator (Stack)
├── AuthNavigator (Stack)          ← when logged out
│   ├── Login
│   └── Register
└── when logged in:
    ├── HomeNavigator (Bottom Tabs)
    │   ├── Home
    │   ├── Discover
    │   ├── Meal Planner
    │   ├── Shopping List
    │   └── Profile
    ├── My Recipes
    ├── Recipe Details
    └── Add / Edit Recipe
```

There are **10 screens** in total. Home, Discover, Meal Planner, Shopping List, Profile, My Recipes, Recipe Details and Add / Edit Recipe are dynamic: they load their data from Supabase.

---

## 5. List → Details Flow

### List / Overview Screen

- **What's shown:** recipe cards with a photo, category, name and prep time.
  - **Home:** the 10 newest shared recipes in a horizontal list
  - **Discover:** all shared recipes, with a search box (searches the recipe names as you type) and category buttons (All, Breakfast, Lunch, Dinner, Dessert, Snacks, Drinks)
  - **My Recipes:** two tabs: **My recipes** (your recipes, shared and private) and **Favorites** (the recipes you saved with the heart), with the count of each
- **How you interact with it:** tap a card to open the recipe. Pull down to refresh the list (Discover and My Recipes). In My Recipes, swipe a card to the left for a quick edit or delete. Hold a card to add the recipe to your meal plan.

### Details Screen

- **How navigation is triggered:** tapping a recipe card calls `navigation.navigate("RecipeDetails", { recipeId: recipe.id })`.
- **What data is received via route parameters:** the recipe id. The Details screen reads it with `route.params` and loads the full recipe from Supabase.

The Add / Edit Recipe screen works the same way: for editing it gets `{ recipeId, isEdit: true }` and fills the form with the saved recipe.

---

## 6. Data Source & Backend

### Backend Type

**Real backend: Supabase.** The app talks to it through its REST API with Axios.

- **Database:** a `recipes` table
- **Login:** Supabase Auth with email and password
- **Photos:** stored in a public Supabase Storage bucket called `recipes`
- **Security:** Row Level Security (RLS) is turned on, so the database itself checks who can see and change each recipe. Every request sends the user's login token.

Because Supabase is already online, the data stays there between app starts and is the same on every phone.

---

## 7. Data Operations (CRUD)

The main collection is **recipes**.

### Read (GET)

- **Where:** Home shows the newest shared recipes, Discover shows all shared recipes, My Recipes shows only your recipes, Profile shows how many recipes you have, and Recipe Details shows one recipe.

### Create (POST)

- **How:** tap **Add Your Own Recipe** on Home or **Add new recipe** in My Recipes. Fill in the photo, name, description, category, prep time, servings, ingredients and instructions, choose if the recipe is shared, and tap **Create recipe**. The photo is uploaded to Supabase Storage first, then the recipe is saved with your user id.
- **What you see afterwards:** a *"Recipe created"* message, and you go back to the previous screen, where the new recipe is already in the list.

### Update / Delete (Mutation)

Both are implemented.

- **Update (PATCH):** open one of your recipes and tap **Edit** under the title (or swipe it to the left in My Recipes and tap **Edit**). The form opens already filled in, so you only change what you need. You can keep the old photo or choose a new one. After saving you see *"Recipe updated"*.
- **Delete (DELETE):** open one of your recipes and tap **Delete** under the title (or swipe it to the left in My Recipes and tap **Delete**). The app asks *"Are you sure you want to delete …? This cannot be undone."* After you confirm, you see *"Recipe deleted"*.
- **How the UI is updated:** after deleting, the recipe is removed from the list straight away. After creating or editing, the lists reload every time their screen is opened again, so the changes show up without restarting the app. Recipe Details also loads the recipe again when you come back from editing it.

---

## 8. Forms & Validation

### Forms Used

- Register
- Login
- Add Recipe
- Edit Recipe
- Search (Discover)

### Validation Rules

The rules are in `utils/validation.utils.js`. The problem is shown in red under the field, and the error disappears as soon as you start typing.

- **Name (Register):** required, at least 2 characters
- **Email (Register and Login):** required, must be a valid email address
- **Password (Register)** – multiple rules: required **and** at least 6 characters
- **Confirm password:** required and must match the password
- **Recipe name:** required, at least 3 characters
- **Prep time and Servings:** must be numbers greater than 0
- **Ingredients:** at least one ingredient
- **Cooking instructions:** required

If something is wrong, nothing is sent to the server. The same rules are also set in the Supabase database (`name` is required, prep time and servings must be greater than 0).

### Input Controls

Besides normal text fields, the recipe form uses:

- **Switch:** *Share with community* (decides if the recipe is public or private)
- **Custom picker:** a drop-down list for the category
- **Image picker:** camera and gallery for the recipe photo

---

## 9. Native Device Features

### Used Native Feature(s)

**Camera / Image Picker** (`expo-image-picker`)

### Usage Description

- **Where is it used?** On the Add / Edit Recipe screen, in the **Recipe photo** box (`components/PhotoPicker.js`).
- **What functionality does it provide?**
  - **Camera:** take a new photo of your dish
  - **Gallery:** choose a photo from the phone
  - The app asks for permission first. You can crop the photo, see a preview, change it or remove it.
  - When you save the recipe, the photo is uploaded to Supabase Storage and its link is saved with the recipe. The photo is then shown on the recipe cards and on the Details screen for everyone who can see the recipe.
  - A spinner shows while the camera or gallery is opening, and *"Uploading photo…"* shows while the photo is being uploaded.

---

## 10. Typical User Flow

1. A new user opens the app, registers and is greeted by name on the Home screen.
2. They look through the newest recipes on Home and search for a dinner idea in Discover.
3. They open a recipe and read the ingredients and the steps.
4. They add their own recipe with a photo taken with the camera and share it with the community.
5. They add a second recipe and keep it private.
6. In Profile → My Recipes they open a recipe and tap **Edit** to change it, then **Delete** an old one.
7. They close the app. When they open it again the next day, they are still logged in. Later they log out from Profile.

---

## 11. Error & Edge Case Handling

- **Authentication errors:** the forms are checked before anything is sent. If Supabase says no (for example, wrong password or the email is already used), the message is shown in a pop-up. While login or register is running, the button shows a spinner. If the login can't be renewed, the user is logged out with a message.
- **Network or data errors:** every screen that loads data shows a loading spinner or a loading message. If a request fails, the screen shows *"Could not load recipes."* with the reason and a **Try again** button, instead of a broken screen. If saving or deleting fails, a pop-up explains why and the form keeps your data. The save button is disabled while saving, so a recipe can't be saved twice.
- **Empty or missing data:** there are messages for *"You haven't added any recipes yet."*, *"No shared recipes yet."*, *"No recipes match your search."* and *"Recipe not found"*. Recipes without a category simply don't show one.

---

# Architecture

## Overview

Foodie is an Expo app. All its data comes from Supabase:

```text
Foodie app  ──Axios──▶  Supabase
                         ├── Auth      (accounts, login, token refresh)
                         ├── Database  (recipes, protected with RLS)
                         └── Storage   (recipe photos)
```

## Folders

```text
src/
├── api/          Functions that talk to Supabase (auth, recipes, photos) and the API client that adds the login token
├── components/   Reusable parts: recipe card, swipeable card, photo picker, headers, auth form parts
├── constants/    The list of recipe categories
├── contexts/     AuthContext, AuthProvider and the useAuth hook
├── hooks/        useSecureState (state saved in Secure Store)
├── navigation/   RootNavigator, AuthNavigator and HomeNavigator (tabs)
├── screens/      One file per screen
├── theme/        App colors
└── utils/        Validation, the current session, error messages and small helpers
App.js            Starts the app: safe area, gestures, navigation and AuthProvider
```

## How the Parts Work Together

- **Screens** load their own data. Small components like the recipe card get their data through props.
- **The `api` folder** is the only place that talks to Supabase. Screens call simple functions like `recipeApi.getShared()` or `recipeApi.getByUser(userId)`.
- **The API client** (`api/api.js`) adds the API key and the login token to every request and renews the token before it expires.
- **State:** the login lives in `AuthContext` (and in Secure Store). Everything else (form values, loading, errors) stays inside the screen that uses it.
- **Validation** lives in `utils`, so the Add and Edit forms use exactly the same rules.

## React Native Techniques

- **Hooks:** `useState`, `useEffect`, `useCallback`, `useContext`, `useFocusEffect` (reload a list every time its screen is opened), `useSafeAreaInsets`, `useHeaderHeight`, and my own `useAuth` and `useSecureState`.
- **Mount / update / unmount example:** Recipe Details loads the recipe when it opens (mount), loads it again if the recipe id changes or you tap *Try again* (update), and ignores the answer if you leave the screen before it arrives (unmount):

```js
useEffect(() => {
  let isActive = true;

  const fetchRecipe = async () => {
    const data = await recipeApi.getById(recipeId);
    if (isActive) setRecipe(data);
  };

  fetchRecipe();

  return () => {
    isActive = false;
  };
}, [recipeId, reloadKey]);
```

- **Lists:** `FlatList` with pull-to-refresh (`RefreshControl`), and a swipeable card (`ReanimatedSwipeable`) as a shortcut for edit and delete.
- **Keyboard and screen edges:** `KeyboardAvoidingView` on the recipe form and the login and register screens, so the keyboard never covers the field you're typing in. `SafeAreaProvider` and safe area insets keep the content away from the notch and the gesture bar, and the status bar is set to dark icons.

## Data Model

```text
recipes   id, created_at, name, description, category, prep_time, servings,
          ingredients (json list), instructions, image_url, is_shared, user_id
favorites user_id, recipe_id, created_at
ratings   user_id, recipe_id, stars (1-5), created_at
meal_plans id, user_id, recipe_id, planned_date, meal_type, created_at
shopping_items id, user_id, name, is_checked, recipe_id (optional), created_at
```

`user_id` links each recipe to the person who created it (`auth.users`). If a user is deleted, their recipes are deleted too.

`favorites` saves which recipes each user marked with a heart. A user can save a recipe only once, and when a recipe or a user is deleted, its favorites are deleted too.

`ratings` keeps the stars (1 to 5) each user gave a recipe. Every user has one rating per recipe and can't rate their own recipes. The recipes are loaded together with their ratings (`select=*,ratings(stars,user_id)`), and the app calculates the average.

`meal_plans` keeps which recipe a user plans to cook on which day and for which meal (Breakfast, Lunch, Dinner or Snack). The **Meal Planner** tab shows them by week, and the **food diary** on Home shows today's meals. There are three ways to plan a meal:

- **Recipe Details → Add to meal plan:** choose the day and the meal. Afterwards the app goes back to the list you came from.
- **Meal Planner → ＋ Add** next to a meal (for example Lunch): Discover opens in "choose a recipe" mode with a banner on top, and every recipe has a round **＋** button that plans it for that day and meal straight away.
- **Hold a recipe** in Home, Discover or My Recipes: the **Add to meal plan** window opens without opening the recipe.

`shopping_items` is the user's shopping list. You can add items by hand, or tap **🛒 Add this week's ingredients** in the Meal Planner: the ingredients of all recipes planned for that week are added, and the ones already on the list (and not bought yet) are skipped. `recipe_id` remembers which recipe an ingredient came from, so the list is grouped as **My items**, **From Chicken Caesar Salad** and so on.

## Database Rules (RLS)

| Action | Who can do it |
|---|---|
| Read | Logged-in users: shared recipes and their own recipes |
| Create | Logged-in users, only with their own `user_id` |
| Edit / Delete | Only the owner of the recipe |
| Upload photo | Logged-in users, into the `recipes` bucket |
| Favorites (read, add, remove) | Only the user who saved them |
| Read ratings | Logged-in users, for the recipes they can see |
| Rate, change or remove a rating | Only the user who gave it, and never on their own recipe |
| Meal plans (read, add, remove) | Only the user who planned them, and only with recipes they can see |
| Shopping list (read, add, tick, remove) | Only the user who owns the list |

<details>
<summary>SQL for the rules</summary>

```sql
alter table public.recipes enable row level security;

create policy "Users can read shared and own recipes"
on public.recipes for select to authenticated
using (is_shared or user_id = auth.uid());

create policy "Users can create own recipes"
on public.recipes for insert to authenticated
with check (user_id = auth.uid());

create policy "Users can update own recipes"
on public.recipes for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Users can delete own recipes"
on public.recipes for delete to authenticated
using (user_id = auth.uid());

create policy "Authenticated users can upload recipe photos"
on storage.objects for insert to authenticated
with check (bucket_id = 'recipes');

create table public.favorites (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  recipe_id uuid not null references public.recipes(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, recipe_id)
);

alter table public.favorites enable row level security;

create policy "Users can read own favorites"
on public.favorites for select to authenticated
using (user_id = auth.uid());

create policy "Users can add own favorites"
on public.favorites for insert to authenticated
with check (user_id = auth.uid());

create policy "Users can remove own favorites"
on public.favorites for delete to authenticated
using (user_id = auth.uid());

create table public.ratings (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  recipe_id uuid not null references public.recipes(id) on delete cascade,
  stars smallint not null check (stars between 1 and 5),
  created_at timestamptz not null default now(),
  primary key (user_id, recipe_id)
);

alter table public.ratings enable row level security;

create policy "Users can read ratings of visible recipes"
on public.ratings for select to authenticated
using (exists (select 1 from public.recipes r where r.id = recipe_id));

create policy "Users can rate other people's recipes"
on public.ratings for insert to authenticated
with check (
  user_id = auth.uid()
  and exists (select 1 from public.recipes r where r.id = recipe_id and r.user_id <> auth.uid())
);

create policy "Users can change own ratings"
on public.ratings for update to authenticated
using (user_id = auth.uid())
with check (
  user_id = auth.uid()
  and exists (select 1 from public.recipes r where r.id = recipe_id and r.user_id <> auth.uid())
);

create policy "Users can remove own ratings"
on public.ratings for delete to authenticated
using (user_id = auth.uid());

create table public.meal_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  recipe_id uuid not null references public.recipes(id) on delete cascade,
  planned_date date not null,
  meal_type text not null check (meal_type in ('Breakfast', 'Lunch', 'Dinner', 'Snack')),
  created_at timestamptz not null default now()
);

create index meal_plans_user_date_idx on public.meal_plans (user_id, planned_date);

alter table public.meal_plans enable row level security;

create policy "Users can read own meal plans"
on public.meal_plans for select to authenticated
using (user_id = auth.uid());

create policy "Users can plan visible recipes"
on public.meal_plans for insert to authenticated
with check (
  user_id = auth.uid()
  and exists (select 1 from public.recipes r where r.id = recipe_id)
);

create policy "Users can remove own meal plans"
on public.meal_plans for delete to authenticated
using (user_id = auth.uid());

create table public.shopping_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 200),
  is_checked boolean not null default false,
  recipe_id uuid references public.recipes(id) on delete set null,
  created_at timestamptz not null default now()
);

create index shopping_items_user_idx on public.shopping_items (user_id);

alter table public.shopping_items enable row level security;

create policy "Users can read own shopping list"
on public.shopping_items for select to authenticated
using (user_id = auth.uid());

create policy "Users can add to own shopping list"
on public.shopping_items for insert to authenticated
with check (user_id = auth.uid());

create policy "Users can update own shopping list"
on public.shopping_items for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Users can remove from own shopping list"
on public.shopping_items for delete to authenticated
using (user_id = auth.uid());
```

</details>

---

# Planned Features

These are next on my list:

- Reminders for planned meals (the notifications bell)
- Settings: change your name and password
- The app in Bulgarian and English
- Forgot password and login with Google / Apple (started in the code, marked with `TODO`)

---

# Credits

The design of the app was created with the help of Claude and ChatGPT. Parts of the code were written with the help of Claude Code.