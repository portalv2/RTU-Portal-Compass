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

const academicColumns = {
  college: "College",
  program: "Program",
  "year level": "Year_Level&Status",
  "enrollment status": "Enrollment_Status",
  "enrolled term": "Enrolled_Term",
  block: "Block_Enrollment_Status",
};

async function loadProfile() {
  try {
    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError) {
      throw userError;
    }

    if (!userData.user?.email) {
      window.location.replace("../index.html");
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

    const { data: academicDetails, error: academicError } = await supabase
      .from("Academic_Details")
      .select("*")
      .eq("Email_Address", userData.user.email)
      .maybeSingle();

    if (academicError) {
      throw academicError;
    }

    if (!academicDetails) {
      showStatus("No academic record was found for this signed-in account.", true);
    }

    if (academicDetails) {
      document.querySelectorAll("[data-academic-field]").forEach((element) => {
        const field = element.getAttribute("data-academic-field");
        element.textContent = displayValue(academicDetails[academicColumns[field]]);
      });

      document.querySelector('[data-academic-summary="year-level-status"]').textContent =
        displayValue(academicDetails["Year_Level&Status"]);
      document.querySelector('[data-academic-summary="block-enrollment-status"]').textContent =
        displayValue(academicDetails["Block_Enrollment_Status"]);
      status.hidden = true;
    }
  } catch (error) {
    const errorMessage =
      typeof error?.message === "string" && error.message.trim()
        ? error.message
        : "Please try again.";
    showStatus(
      `Could not load your profile: ${errorMessage}`,
      true,
    );
  }
}

loadProfile();
