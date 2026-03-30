import { useEffect, useState } from "react";
import AuthPage from "../features/auth/pages/AuthPage";
import DashboardHomePage from "../features/dashboard/pages/DashboardHomePage";
import IntroAnimation from "../features/intro/components/IntroAnimation";
import { isIntroExpired, markIntroFinished } from "../features/intro/lib/introSession";

function usePathname() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return path;
}

export default function App() {
  const path = usePathname();
  const [expired, setExpired] = useState(() => isIntroExpired());
  const isAuthRoute = path === "/auth" || path === "/login" || path === "/signup";

  useEffect(() => {
    // If user lands on "/" after session is still valid, redirect to /dashboard.
    if (path === "/" && !expired) {
      window.history.replaceState({}, "", "/dashboard");
    }
  }, [expired, path]);

  return (
    <>
      {isAuthRoute ? <AuthPage /> : <DashboardHomePage />}

      {!isAuthRoute && expired && (
        <IntroAnimation
          onFinish={() => {
            markIntroFinished();
            setExpired(false);
            window.history.replaceState({}, "", "/dashboard");
            window.dispatchEvent(new PopStateEvent("popstate"));
          }}
        />
      )}
    </>
  );
}

