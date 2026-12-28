import { ROLES } from "@/entities/modal/roles";
import type { RoleSelectedProps, UserRole } from "@/shared/types";
import { useState } from "react";
import "./SelectedRole.css";

const SelectedRole = ({ role, onSelectRole }: RoleSelectedProps) => {
  const [selected, setSelected] = useState<UserRole | "">(role ?? "");

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const matched = ROLES.find((el) => el.role === event.target.value);
    setSelected(matched ? matched.role : "");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selected) {
      onSelectRole(selected);
    }
  };

  return (
    <form className="selectedRole" onSubmit={handleSubmit}>
      <h3 className="selectedRole__text">Выбери кто ты сегодня ?</h3>
      <select
        className="selectedRole__select"
        value={selected}
        onChange={handleChange}
      >
        <option value="" className="selectedRole__option">
          Выберите роль
        </option>
        {ROLES.map((el) => (
          <option
            key={el.role}
            value={el.role}
            className="selectedRole__option"
          >
            {el.name}
          </option>
        ))}
      </select>
      <button className="selectedRole__btn" type="submit" disabled={!selected}>
        Подтвердить
      </button>
    </form>
  );
};

export default SelectedRole;
