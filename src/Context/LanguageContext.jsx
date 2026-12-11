import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [idioma, setIdioma] = useState("en"); // abre em inglês por padrão

  function alternarIdioma() {
    setIdioma((atual) => (atual === "en" ? "pt" : "en"));
  }

  return (
    <LanguageContext.Provider value={{ idioma, alternarIdioma }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
