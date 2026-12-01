import { supabase } from "./supabase-client.js";

const status = document.querySelector("#profile-status");

function showStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("profile-status-error", isError);
  status.hidden = false;
}

function displayValue(value) {
  return value == null || String(value).trim() === "" ? "—" : String(value);
}

async function loadProfile() {
  try {
    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError) {
      throw userError;
    }

    if (!userData.user?.email) {
      window.location.replace("Sign_in.html");
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profile_details")
      .select("*")
      .eq("Email Address", userData.user.email)
      .maybeSingle();

    if (profileError) {
      throw profileError;
    }

    if (!profile) {
      showStatus("No profile record was found for this signed-in account.", true);
      return;
    }

    document.querySelectorAll("[data-profile-field]").forEach((element) => {
      const field = element.getAttribute("data-profile-field");
      element.textContent = displayValue(profile[field]);
    });

    const fullName = displayValue(profile["Full Name"]);
    const initials = fullName === "—"
      ? "ST"
      : fullName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    document.querySelector(".profile-avatar").textContent = initials;

    status.hidden = true;
  } catch (error) {
    showStatus(
      error instanceof Error
        ? `Could not load your profile: ${error.message}`
        : "Could not load your profile. Please try again.",
      true,
    );
  }
}

loadProfile();
