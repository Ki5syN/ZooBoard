import Card from "@/entities/card/Card";
import { ROLES } from "@/entities/modal/roles";
import type { AnimalRole } from "@/shared/types";
import "./RoomsPreview.css";

const RoomsPreview = () => {
  const animalRole = ROLES.filter(
    (el): el is AnimalRole => el.role !== "owner",
  );

  return (
    <div className="panel">
      {animalRole.map((el) => (
        <Card key={el.role} {...el} />
      ))}
    </div>
  );
};

export default RoomsPreview;
