import withAuthorization from "@/features/auth/withAuthorization";
import MainPages from "@/pages/MainPages/MainPages";
import type { ThemeToggleProps, UserRole } from "@/shared/types";
import { useState } from "react";
import Router from "./routing/Router";
import withTheme from "@/features/theme/withTheme";
import RoomPage from "@/pages/RoomPage/RoomPage";

const AuthorizedRoomPage = withAuthorization(RoomPage);

const App = ({ theme, onToggle }: ThemeToggleProps) => {
  const [role, setRole] = useState<UserRole | null>(null);

  const routes = {
    "/": () => (
      <MainPages
        role={role}
        onSelectRole={setRole}
        theme={theme}
        onToggle={onToggle}
      />
    ),
    "/rooms/:id": ({ params }: { params?: Record<string, string> }) => {
      const id = params?.id;

      if (!id) {
        return <div>404 Page not found</div>;
      }

      return <AuthorizedRoomPage params={{ id }} role={role} />;
    },
    "*": () => <div>404 Page not found</div>,
  };

  return (
    <div data-theme={theme}>
      <Router routes={routes} />
    </div>
  );
};

const WrappedApp = withTheme(App);

export default WrappedApp;
