import "./libs/http-interceptor";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { NavbarButtonsProvider } from "./widgets/NavbarButtonsContext.tsx";
import { DeviceProvider } from "./widgets/DeviceContext.tsx";
import { ToastProvider } from "./widgets/Toast/ToastProvider.tsx";
import { PathHistoryProvider } from "./contexts/PathHistoryContext.tsx";
import { QueryParamProvider } from "use-query-params";
import { ReactRouter6Adapter } from "use-query-params/adapters/react-router-6";
import queryString from "query-string";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <div className="flex flex-col items-center justify-center w-full min-h-dvh px-4 text-center">
        <p>此網站正在維護，請稍後再試</p>
        <p>This website is under maintenance, please try later.</p>
      </div>
      {/* <QueryParamProvider
        adapter={ReactRouter6Adapter}
        options={{
          searchStringToObject: queryString.parse,
          objectToSearchString: queryString.stringify,
        }}
      >
        <PathHistoryProvider fallback="/">
          <DeviceProvider>
            <NavbarButtonsProvider>
              <ToastProvider defaultOptions={{ maxStack: 5 }}>
                <App />
              </ToastProvider>
            </NavbarButtonsProvider>
          </DeviceProvider>
        </PathHistoryProvider>
      </QueryParamProvider> */}
    </BrowserRouter>
  </StrictMode>
);
