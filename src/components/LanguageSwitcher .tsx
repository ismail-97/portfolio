import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  const toggleLanguage = () => {
    i18n.changeLanguage(currentLang === "tr" ? "en" : "tr");
  };

  return (
      <i
          onClick={toggleLanguage}
          className="bi bi-globe btn btn-dark">
          {currentLang === "tr" ? " EN" : " TR"}
      </i>

  );
};

export default LanguageSwitcher;