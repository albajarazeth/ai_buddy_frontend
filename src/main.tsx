import React from "react";
import ReactDOM from "react-dom/client";
import {
  ChakraProvider,
  createSystem,
  defineConfig,
  defaultConfig,
} from "@chakra-ui/react";

import App from "./App";

import Login from "./pages/Login";
import Register from "./pages/Register";
import { RootProvider } from "./context/RootProvider";

const config = defineConfig({
  theme: {
    semanticTokens: {
      colors: {
        brand: {
          value: "#ff6f3c",
        },
      },
    },
  },
});

const system = createSystem(defaultConfig, config);

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ChakraProvider value={system}>
      <RootProvider>
        <App />
      </RootProvider>
    </ChakraProvider>
  </React.StrictMode>
);
