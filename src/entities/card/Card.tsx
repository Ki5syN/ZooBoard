import RouterLink from "@/shared/RouterLink/RouterLink";
import type { AnimalRole } from "@/shared/types";
import "./Card.css";

const Card = (props: AnimalRole) => {
  const { name, role, icon, room } = props;

  return (
    <div className="cart">
      <span className="cart__text">{room}</span>
      <RouterLink to={`/rooms/${role}`} aria-label={`Page for ${role}`}>
        <img
          className="cart__img"
          src={icon}
          alt={`Ссылка на страницу ${name}`}
        />
      </RouterLink>
    </div>
  );
};

export default Card;
