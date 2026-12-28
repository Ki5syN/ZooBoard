import SelectedRole from "@/features/auth/SelectedRole";
import ThemeToggle from "@/features/theme/ThemeToggle";
import type { MainPagesProps } from "@/shared/types";
import "./Header.css";

const Header = ({ role, onSelectRole, theme, onToggle }: MainPagesProps) => {
  return (
    <div className="header">
      <SelectedRole role={role} onSelectRole={onSelectRole} />
      <ThemeToggle theme={theme} onToggle={onToggle} />
    </div>
  );
};
export default Header;
