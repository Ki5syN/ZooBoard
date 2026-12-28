import type { MainPagesProps } from "@/shared/types";
import Header from "@/widgets/Header/Header";
import RoomsPreview from "@/widgets/RoomsPreview/RoomsPreview";
import "./MainPages.css";

const MainPages = (props: MainPagesProps) => {
  const { role, onSelectRole, theme, onToggle } = props;

  return (
    <div className="main-page">
      <Header
        role={role}
        onSelectRole={onSelectRole}
        theme={theme}
        onToggle={onToggle}
      />
      <RoomsPreview />
    </div>
  );
};

export default MainPages;
