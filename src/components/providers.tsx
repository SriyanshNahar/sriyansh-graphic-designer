import SocketContextProvider from "@/contexts/socketio";
import Preloader from "./preloader";
import SmoothScroll from "./smooth-scroll";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "./ui/toaster";

import { TooltipProvider } from "./ui/tooltip";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      disableTransitionOnChange
    >
      <Preloader>
        <SocketContextProvider>
          <TooltipProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </TooltipProvider>
          <Toaster />
        </SocketContextProvider>
      </Preloader>
    </ThemeProvider>
  );
};
