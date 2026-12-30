import { lazy, Suspense } from "react";
import "./App.css";

import ErrorBoundary from "./components/ErrorBoundary";
import MainContainer from "./components/MainContainer";
import { LoadingProvider } from "./context/LoadingProvider";

// three.js is heavy, so the character loads separately and never blocks the page.
const CharacterModel = lazy(() => import("./components/Character"));

const App = () => {
  return (
    <>
      <LoadingProvider>
        <MainContainer>
          <ErrorBoundary fallback={null}>
            <Suspense>
              <CharacterModel />
            </Suspense>
          </ErrorBoundary>
        </MainContainer>
      </LoadingProvider>
    </>
  );
};

export default App;
