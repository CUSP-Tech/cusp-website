/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_BASE_URL?: string;
  readonly PUBLIC_STATICFORMS_URL?: string;
  readonly PUBLIC_STATICFORMS_API_KEY?: string;
  readonly PUBLIC_GFORM_URL?: string;
  readonly PUBLIC_GFORM_ENTRY_NAME?: string;
  readonly PUBLIC_GFORM_ENTRY_EMAIL?: string;
  readonly PUBLIC_GFORM_ENTRY_MESSAGE?: string;
  readonly PUBLIC_GFORM_ENTRY_META?: string;
  readonly PUBLIC_FORM_SUCCESS_MESSAGE?: string;
  readonly PUBLIC_FORM_ERROR_MESSAGE?: string;
  readonly PUBLIC_FORM_SENDING_MESSAGE?: string;
  readonly PUBLIC_FORM_NETWORK_ERROR_MESSAGE?: string;

  readonly VITE_BASE_URL?: string;
  readonly VITE_STATICFORMS_URL?: string;
  readonly VITE_STATICFORMS_API_KEY?: string;
  readonly VITE_GFORM_URL?: string;
  readonly VITE_GFORM_ENTRY_NAME?: string;
  readonly VITE_GFORM_ENTRY_EMAIL?: string;
  readonly VITE_GFORM_ENTRY_MESSAGE?: string;
  readonly VITE_GFORM_ENTRY_META?: string;
  readonly VITE_FORM_SUCCESS_MESSAGE?: string;
  readonly VITE_FORM_ERROR_MESSAGE?: string;
  readonly VITE_FORM_SENDING_MESSAGE?: string;
  readonly VITE_FORM_NETWORK_ERROR_MESSAGE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
