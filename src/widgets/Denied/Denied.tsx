import { ROLES } from "@/entities/modal/roles";

const Denied = ({ roomId }: { roomId: string }) => {
  const role = ROLES.find((el) => el.role === roomId && "message" in el);
  const message =
    role && "message" in role ? role.message : "Сюда вход закрыт.";

  return (
    <div className="denied">
      <span className="denied__message">{message}</span>
    </div>
  );
};

export default Denied;
