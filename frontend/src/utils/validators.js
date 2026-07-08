

export const emailValidation = {
  required: "Email is required",
  pattern: {
    value: /^\S+@\S+\.\S+$/,
    message: "Invalid email address",
  },
};

export const passwordValidation = {
  required: "Password is required",
  pattern: {
    value:
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
    message:
      "Minimum 8 characters, 1 uppercase, 1 number, 1 special character",
  },
};

export const fullNameValidation = {
  required: "Full Name is required",
  minLength: {
    value: 2,
    message: "Minimum 2 characters",
  },
  maxLength: {
    value: 100,
    message: "Maximum 100 characters",
  },
};