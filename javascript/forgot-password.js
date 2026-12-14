import { supabase } from "./supabase-client.js";

const requestSection = document.querySelector("#request-section");
const passwordSection = document.querySelector("#password-section");
const requestForm = document.querySelector("#reset-request-form");
const passwordForm = document.querySelector("#new-password-form");
const requestMessage = document.querySelector("#request-message");
const passwordMessage = document.querySelector("#password-message");
const requestSubmitButton = requestForm.querySelector('button[type="submit"]');
let resendCooldown = 0;

function showMessage(element, text, isSuccess = false) {
	element.textContent = text;
	element.classList.toggle("success", isSuccess);
	element.hidden = false;
}

function showPasswordForm() {
	requestSection.hidden = true;
	passwordSection.hidden = false;
	document.title = "Create New Password | RTU Portal";
}

function startResendCooldown(seconds = 60) {
	resendCooldown = seconds;
	requestSubmitButton.disabled = true;
	requestSubmitButton.textContent = `Try again in ${resendCooldown}s`;

	const timer = window.setInterval(() => {
		resendCooldown -= 1;
		requestSubmitButton.textContent =
			resendCooldown > 0 ? `Try again in ${resendCooldown}s` : "Send reset link";

		if (resendCooldown <= 0) {
			window.clearInterval(timer);
			requestSubmitButton.disabled = false;
		}
	}, 1000);
}

requestForm.addEventListener("submit", async (event) => {
	event.preventDefault();
	requestMessage.hidden = true;

	requestSubmitButton.disabled = true;
	requestSubmitButton.textContent = "Sending...";

	try {
		const redirectTo = new URL("Forgot_Password.html", window.location.href);
		const { error } = await supabase.auth.resetPasswordForEmail(
			requestForm.elements.email.value.trim(),
			{ redirectTo: redirectTo.href }
		);

		if (error) throw error;

		showMessage(
			requestMessage,
			"If an account exists for that email, a password reset link has been sent.",
			true
		);
		startResendCooldown();
	} catch (error) {
		const errorMessage =
			error instanceof Error ? error.message : "Unable to send the reset link.";
		const isRateLimited =
			error?.status === 429 ||
			error?.code === "over_email_send_rate_limit" ||
			errorMessage.toLowerCase().includes("rate limit");

		if (isRateLimited) {
			showMessage(
				requestMessage,
				"Too many reset emails were requested. Please wait about 60 seconds before trying again."
			);
			startResendCooldown();
		} else {
			showMessage(requestMessage, errorMessage);
			requestSubmitButton.disabled = false;
			requestSubmitButton.textContent = "Send reset link";
		}
	} finally {
		if (resendCooldown === 0) {
			requestSubmitButton.disabled = false;
			requestSubmitButton.textContent = "Send reset link";
		}
	}
});

passwordForm.addEventListener("submit", async (event) => {
	event.preventDefault();
	passwordMessage.hidden = true;

	const password = passwordForm.elements.password.value;
	const confirmPassword = passwordForm.elements.confirmPassword.value;

	if (password !== confirmPassword) {
		showMessage(passwordMessage, "Passwords do not match.");
		return;
	}

	const submitButton = passwordForm.querySelector('button[type="submit"]');
	submitButton.disabled = true;
	submitButton.textContent = "Updating...";

	try {
		const { error } = await supabase.auth.updateUser({ password });
		if (error) throw error;

		showMessage(passwordMessage, "Password updated successfully. Redirecting to sign in...", true);
		await supabase.auth.signOut();
		window.setTimeout(() => window.location.assign("../index.html"), 1200);
	} catch (error) {
		showMessage(
			passwordMessage,
			error instanceof Error ? error.message : "Unable to update your password. Please try again."
		);
	} finally {
		submitButton.disabled = false;
		submitButton.textContent = "Update password";
	}
});

supabase.auth.onAuthStateChange((event) => {
	if (event === "PASSWORD_RECOVERY") {
		showPasswordForm();
	}
});
