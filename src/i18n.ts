import i18n from "i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import XHR from "i18next-http-backend";

const fallbackLanguage = "en";

const projectToken = import.meta.env.VITE_APP_SIMPLELOCALIZE_PROJECT_TOKEN;
const apiKey = import.meta.env.VITE_APP_SIMPLELOCALIZE_API_KEY;
const cdnBaseUrl = "https://cdn.simplelocalize.io";
const environment =
  import.meta.env.VITE_APP_NODE_ENV == "development"
    ? "_latest"
    : "_production"; // or "_production"

const loadPath = `${cdnBaseUrl}/${projectToken}/${environment}/{{lng}}`;
const endpoint = `https://api.simplelocalize.io/api/v1/translations?importOptions=REPLACE_TRANSLATION_IF_FOUND`;
const missingKeysPushInterval = 10_000; // 10 seconds

const options = {
  order: ["querystring", "navigator"],
  lookupQuerystring: "lng",
};

let missingKeysRequests: any[] = [];

const missingKeyHandler = (
  languages: readonly string[],
  namespace: string,
  key: string,
  fallbackValue: string
) => {
  missingKeysRequests.push({
    key,
    language: fallbackLanguage,
    text: fallbackValue,
  });
};

const pushMissingKeys = () => {
  // DO NOT PUSH MISSING KEYS IN PRODUCTION CODE
  const isProductionCode = import.meta.env.VITE_APP_NODE_ENV === "production";
  if (isProductionCode) {
    return;
  }

  if (missingKeysRequests.length > 0) {
    const requestBody = {
      content: missingKeysRequests,
    };
    fetch(endpoint, {
      method: "POST",
      mode: "cors",
      headers: {
        "Content-Type": "application/json",
        "X-SimpleLocalize-Token": apiKey,
      },
      body: JSON.stringify(requestBody),
    });
    missingKeysRequests = [];
  }
};

// @refresh reset
setInterval(() => pushMissingKeys(), missingKeysPushInterval);

i18n
  .use(XHR) // <---- add this
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    // lng: 'en' // <--- turn off for detection to work
    detection: options,
    fallbackLng: "en",
    backend: {
      loadPath: loadPath,
    },
    supportedLngs: ["de", "en", "es", "fr"],
    interpolation: {
      escapeValue: false,
    },
    debug: false,
  });

export default i18n;
