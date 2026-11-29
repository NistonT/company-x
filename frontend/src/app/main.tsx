import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { createRoot } from "react-dom/client";
import { Toaster } from "sonner";
import "./index.css";
import { HeaderLayout } from "./layout";
import { MotionProvider, RouterProvider, StoreProvider, ThemeProvider } from "./providers";
import { Router } from "./router.tsx";

ModuleRegistry.registerModules([AllCommunityModule]);

createRoot(document.getElementById("root")!).render(
  // Provider
  <RouterProvider>
    <StoreProvider>
      <MotionProvider>
        <ThemeProvider>
          {/* Layout */}
          <HeaderLayout>
            {/* Blocks */}
            <Router />
            <Toaster position="bottom-right" richColors />
          </HeaderLayout>
        </ThemeProvider>
      </MotionProvider>
    </StoreProvider>
  </RouterProvider>,
);
