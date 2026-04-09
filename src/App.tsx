/**
 * App.tsx — Root application component.
 *
 * Sets up the component tree:
 * 1. LoadingProvider  → manages the loading-screen state
 * 2. MainContainer    → layout shell (navbar, sections, footer)
 * 3. CharacterModel   → Three.js 3D character rendered via React
 *                        Three Fiber (lazy-loaded for performance)
 *
 * Both MainContainer and CharacterModel are code-split with
 * React.lazy + Suspense so the initial bundle stays small.
 */

import { lazy, Suspense } from "react";
import "./App.css";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
import { LoadingProvider } from "./context/LoadingProvider";

const App = () => {
  return (
    <>
      <LoadingProvider>
        <Suspense>
          <MainContainer>
            <Suspense>
              {/* 3D character — renders inside Landing on mobile,
                  beside it on desktop (controlled by MainContainer) */}
              <CharacterModel />
            </Suspense>
          </MainContainer>
        </Suspense>
      </LoadingProvider>
    </>
  );
};

export default App;
