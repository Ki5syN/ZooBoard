import { ROOM_BOXES } from "@/entities/modal/roomBoxes";
import type { AnimalRoom } from "@/shared/types";
import Room from "@/widgets/Room/Room/Room";

const RoomPage = ({ role }: { role: AnimalRoom }) => {
  const room = ROOM_BOXES[role];

  return <Room key={role} room={room} />;
};

export default RoomPage;
