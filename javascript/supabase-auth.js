import { supabase } from "./supabase-client.js";

const form = document.querySelector("#sign-in-form");
const message = document.querySelector("#sign-in-message");
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.hidden = true;
  submitButton.disabled = true;
  submitButton.textContent = "Signing in...";

  try {
    const { error } = await supabase.auth.signInWithPassword({
      email: form.elements.email.value.trim(),
      password: form.elements.password.value,
    });

    if (error) {
      throw error;
    }

    window.location.assign("html/MainPage.html");
  } catch (error) {
    message.textContent =
      error instanceof Error ? error.message : "Sign-in failed. Please try again.";
    message.hidden = false;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Sign in";
  }
});

form.querySelectorAll("input, button").forEach((control) => {
  control.disabled = false;
});
