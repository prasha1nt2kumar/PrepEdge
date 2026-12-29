
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendEmailVerification,
  sendPasswordResetEmail
} from "firebase/auth";

import { auth } from "./firebase";

const API_URL = import.meta.env.VITE_API_URL;

// SIGNUP
export const registerUser = async (data) => {
  try {

    // Validate input
    if (!data.name?.trim()) {
      throw new Error("Name is required");
    }

    if (!Array.isArray(data.selectedExams) ||
        data.selectedExams.length === 0) {
      throw new Error("Please select at least one exam");
    }

    // Create Firebase Authentication account
    const credential =
      await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

    const user = credential.user;

    // Update display name
    await updateProfile(user, {
      displayName: data.name.trim()
    });

    // Generate Firebase ID token
    const token = await user.getIdToken();

    // Prepare user profile
    const profileData = {
      name: data.name.trim(),
      phone: data.phone || "",
      selectedExams: data.selectedExams,
      preparationLevel:
        data.preparationLevel || "Beginner"
    };

    console.log("Selected exams:", profileData.selectedExams);

    // Create profile in Firestore through backend
    const response = await fetch(
      `${API_URL}/users/profile`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },

        body: JSON.stringify(profileData)
      }
    );

    const result = await response.json();

    // Display actual backend error
    if (!response.ok) {

      console.error("Backend status:", response.status);
      console.error("Backend response:", result);

      throw new Error(
        result.message ||
        result.error ||
        "Unable to create user profile"
      );
    }

    // Send verification after profile creation
    await sendEmailVerification(user);

    console.log("User profile created successfully");

    return user;

  } catch (error) {

    console.error("Signup error code:", error.code);
    console.error("Signup error message:", error.message);

    throw error;
  }
};

// LOGIN
export const loginUser = async (email, password) => {

  const credential =
    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  return credential.user;
};

// LOGOUT
export const logoutUser = async () => {
  await signOut(auth);
};

// FORGOT PASSWORD
export const resetPassword = async (email) => {
  await sendPasswordResetEmail(auth, email);
};
