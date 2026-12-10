import { useCallback, useState } from "react";
import "./css/App.css";

import Header from "./components/Header";
import LoginForm from "./components/LoginForm";
import InputCard from "./components/InputCard";
import ResultCard from "./components/ResultCard";

import { useAuth } from "./hooks/useAuth";
import { useTranslator } from "./hooks/useTranslator";
import { useIncomingText } from "./hooks/useIncomingText";
import { useSpeech } from "./hooks/useSpeech";
import { getPageSelection } from "./lib-mine/pageSelection";

export default function App() {
  const { token, ready, signIn, signOut } = useAuth();
  const { result, loading, error, setError, hasQueued, translate, clear } =
    useTranslator(token, signOut);
  const { speaking, toggle: toggleSpeak, stop: stopSpeaking } = useSpeech();

  const [text, setText] = useState("");

  const translateText = useCallback(
    (value) => {
      stopSpeaking();
      setText(value);
      translate(value);
    },
    [stopSpeaking, translate]
  );

  // Text from the context menu or from selecting on any page
  useIncomingText(translateText, ready);

  const handleUseSelection = async () => {
    const s = await getPageSelection();
    if (s) translateText(s);
    else setError("No text selected on the page.");
  };

  const handleLogout = async () => {
    stopSpeaking();
    await signOut();
    clear();
  };

  if (!ready) return null;

  if (!token) {
    return (
      <main className="app">
        <Header subtitle="Sign in to continue" />
        <LoginForm onSubmit={signIn} hasQueued={hasQueued} externalError={error} />
      </main>
    );
  }

  return (
    <main className="app">
      <Header subtitle="Translate to Moroccan Darija" onLogout={handleLogout} />

      <InputCard
        text={text}
        onChange={setText}
        onTranslate={() => translateText(text)}
        onUseSelection={handleUseSelection}
        loading={loading}
      />

      {error && <p className="error">{error}</p>}

      {(result || loading) && (
        <ResultCard
          result={result}
          loading={loading}
          speaking={speaking}
          onToggleSpeak={() => toggleSpeak(result)}
        />
      )}
    </main>
  );
}