import { supabase } from "./supabase-client.js";

const logoutButton = document.querySelector("#logout-button");

logoutButton?.addEventListener("click", async () => {
  logoutButton.disabled = true;

  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }

    window.location.replace("../index.html");
  } catch (error) {
    console.error("Sign-out failed:", error);
    window.alert(
      error instanceof Error
        ? `Unable to log out: ${error.message}`
        : "Unable to log out. Please try again."
    );
    logoutButton.disabled = false;
  }
});
