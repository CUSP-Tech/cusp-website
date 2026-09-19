// Contact Form Handler
// Handles form submission to both StaticForms (primary) and Google Forms (async)

import CONFIG from "./config";

function initContactForm() {
  const contactForm = document.getElementById("contactForm") as HTMLFormElement | null;
  const formStatus = document.getElementById("formStatus") as HTMLElement | null;

  if (!contactForm) return;

  const sendToGoogleForms = async (
    name: string,
    email: string,
    message: string,
    timestamp: string,
    pageUrl: string
  ): Promise<void> => {
    if (!CONFIG.CONTACT_FORM.GFORM_URL || !CONFIG.CONTACT_FORM.GFORM_ENTRY_IDS.name) {
      return;
    }
    try {
      const gFormData = new URLSearchParams();
      gFormData.append(CONFIG.CONTACT_FORM.GFORM_ENTRY_IDS.name, name);
      gFormData.append(CONFIG.CONTACT_FORM.GFORM_ENTRY_IDS.email, email);
      gFormData.append(CONFIG.CONTACT_FORM.GFORM_ENTRY_IDS.message, message);

      const metaDetails = `Timestamp: ${timestamp}\nURL: ${pageUrl}`;
      gFormData.append(CONFIG.CONTACT_FORM.GFORM_ENTRY_IDS.meta, metaDetails);

      await fetch(CONFIG.CONTACT_FORM.GFORM_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: gFormData,
      });
      console.log("Data also sent to Google Forms backup");
    } catch (error) {
      console.warn("Google Forms async send failed (non-critical):", error);
    }
  };

  contactForm.addEventListener("submit", async (e: Event) => {
    e.preventDefault();
    e.stopPropagation();

    if (formStatus) {
      formStatus.innerText = CONFIG.CONTACT_FORM.SENDING_MESSAGE;
      formStatus.className = "text-center text-sm mt-4 text-gray-400";
    }

    const nameInput = document.getElementById("name") as HTMLInputElement | null;
    const emailInput = document.getElementById("email") as HTMLInputElement | null;
    const messageInput = document.getElementById("message") as HTMLTextAreaElement | null;

    if (!nameInput || !emailInput || !messageInput) {
      console.error("Form elements not found");
      return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const timestamp = new Date().toISOString();
    const pageUrl = window.location.href;

    try {
      const staticFormsData = new FormData();
      staticFormsData.append("apiKey", CONFIG.CONTACT_FORM.STATICFORMS_API_KEY);
      staticFormsData.append("name", name);
      staticFormsData.append("email", email);
      staticFormsData.append("message", message);
      staticFormsData.append("timestamp", timestamp);
      staticFormsData.append("pageUrl", pageUrl);

      const response = await fetch(CONFIG.CONTACT_FORM.STATICFORMS_URL, {
        method: "POST",
        body: staticFormsData,
      });

      if (response.ok) {
        if (formStatus) {
          formStatus.innerText = CONFIG.CONTACT_FORM.SUCCESS_MESSAGE;
          formStatus.className = "text-center text-sm mt-4 text-green-400";
        }
        contactForm.reset();

        sendToGoogleForms(name, email, message, timestamp, pageUrl);

        setTimeout(() => {
          if (formStatus) {
            formStatus.innerText = "";
          }
        }, 5000);
      } else {
        throw new Error("StaticForms response not ok");
      }
    } catch (error) {
      console.error("StaticForms submission failed:", error);
      if (formStatus) {
        formStatus.innerText = CONFIG.CONTACT_FORM.ERROR_MESSAGE;
        formStatus.className = "text-center text-sm mt-4 text-red-400";
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initContactForm);
} else {
  initContactForm();
}
