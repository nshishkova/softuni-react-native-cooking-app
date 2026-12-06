const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PASSWORD_MIN_LENGTH = 6;

export const validateRegister = ({ name, email, password, confirmPassword }) => {
  const errors = {};

  if (!name.trim()) {
    errors.name = "Name is required.";
  } else if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < PASSWORD_MIN_LENGTH) {
    errors.password = `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
};

export const validateLogin = ({ email, password }) => {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!password) {
    errors.password = "Password is required.";
  }

  return errors;
};

const isPositiveNumber = (value) => {
  const number = Number(value);
  return String(value).trim() !== "" && Number.isFinite(number) && number > 0;
};

export const validateRecipe = ({ name, prep_time, servings, ingredients, instructions }) => {
  const errors = {};

  if (!name.trim()) {
    errors.name = "Recipe name is required.";
  } else if (name.trim().length < 3) {
    errors.name = "Recipe name must be at least 3 characters.";
  }

  if (!isPositiveNumber(prep_time)) {
    errors.prep_time = "Enter prep time in minutes.";
  }

  if (!isPositiveNumber(servings)) {
    errors.servings = "Enter number of servings.";
  }

  if (!ingredients.length) {
    errors.ingredients = "Add at least one ingredient.";
  }

  const instructionsText = Array.isArray(instructions)
    ? instructions.join("\n")
    : String(instructions ?? "");

  if (!instructionsText.trim()) {
    errors.instructions = "Cooking instructions are required.";
  }

  return errors;
};

export const hasErrors = (errors) => Object.keys(errors).length > 0;
