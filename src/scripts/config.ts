// Configuration file for CUSP website
// Uses environment variables for sensitive data, supporting both PUBLIC_* and VITE_* prefixes

interface GFormEntryIds {
  name: string;
  email: string;
  message: string;
  meta: string;
}

interface ContactFormConfig {
  STATICFORMS_URL: string;
  STATICFORMS_API_KEY: string;
  GFORM_URL: string;
  GFORM_ENTRY_IDS: GFormEntryIds;
  SUCCESS_MESSAGE: string;
  ERROR_MESSAGE: string;
  SENDING_MESSAGE: string;
  NETWORK_ERROR_MESSAGE: string;
}

interface AppConfig {
  BASE_URL: string;
  CONTACT_FORM: ContactFormConfig;
}

const env = import.meta.env;

const CONFIG: AppConfig = {
  BASE_URL:
    env.PUBLIC_BASE_URL ||
    env.VITE_BASE_URL ||
    "https://res.cloudinary.com/dr6lvwubh/raw/upload/v1529908256",
  CONTACT_FORM: {
    STATICFORMS_URL:
      env.PUBLIC_STATICFORMS_URL ||
      env.VITE_STATICFORMS_URL ||
      "https://api.staticforms.dev/submit",
    STATICFORMS_API_KEY:
      env.PUBLIC_STATICFORMS_API_KEY ||
      env.VITE_STATICFORMS_API_KEY ||
      "",
    GFORM_URL:
      env.PUBLIC_GFORM_URL ||
      env.VITE_GFORM_URL ||
      "",
    GFORM_ENTRY_IDS: {
      name:
        env.PUBLIC_GFORM_ENTRY_NAME ||
        env.VITE_GFORM_ENTRY_NAME ||
        "",
      email:
        env.PUBLIC_GFORM_ENTRY_EMAIL ||
        env.VITE_GFORM_ENTRY_EMAIL ||
        "",
      message:
        env.PUBLIC_GFORM_ENTRY_MESSAGE ||
        env.VITE_GFORM_ENTRY_MESSAGE ||
        "",
      meta:
        env.PUBLIC_GFORM_ENTRY_META ||
        env.VITE_GFORM_ENTRY_META ||
        "",
    },
    SUCCESS_MESSAGE:
      env.PUBLIC_FORM_SUCCESS_MESSAGE ||
      env.VITE_FORM_SUCCESS_MESSAGE ||
      "Message sent successfully! We'll get back to you soon.",
    ERROR_MESSAGE:
      env.PUBLIC_FORM_ERROR_MESSAGE ||
      env.VITE_FORM_ERROR_MESSAGE ||
      "Error sending message. Please try again.",
    SENDING_MESSAGE:
      env.PUBLIC_FORM_SENDING_MESSAGE ||
      env.VITE_FORM_SENDING_MESSAGE ||
      "Sending...",
    NETWORK_ERROR_MESSAGE:
      env.PUBLIC_FORM_NETWORK_ERROR_MESSAGE ||
      env.VITE_FORM_NETWORK_ERROR_MESSAGE ||
      "Failed to send. Please check your connection and try again.",
  },
};

export default CONFIG;
export type { AppConfig, ContactFormConfig, GFormEntryIds };
