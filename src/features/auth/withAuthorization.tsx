import { type ComponentType } from "react";
import { type AccessProps, type AnimalRoom } from "@/shared/types";
import { ROOM_BOXES } from "@/entities/modal/roomBoxes";
import Denied from "@/widgets/Denied/Denied";

const isAnimalRoom = (id: string): id is AnimalRoom =>
  Object.prototype.hasOwnProperty.call(ROOM_BOXES, id);

function withAuthorization(Component: ComponentType<{ role: AnimalRoom }>) {
  return function Authorization(props: AccessProps) {
    const roomId = props.params.id;
    const { role } = props;

    if (!isAnimalRoom(roomId)) {
      return <div>404 Page not found</div>;
    }

    if (roomId === role || role === "owner") {
      return <Component role={roomId} />;
    }

    return <Denied roomId={roomId} />;
  };
}

export default withAuthorization;
