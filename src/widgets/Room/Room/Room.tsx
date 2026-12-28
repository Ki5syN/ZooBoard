import { useRef, useState } from "react";
import RouterLink from "@/shared/RouterLink/RouterLink";
import type { Point, RoomConfig } from "@/shared/types";
import "./Room.css";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const Room = ({ room }: { room: RoomConfig }) => {
  const { title, background, items } = room;
  const panelRef = useRef<HTMLDivElement | null>(null);
  const draggingIdRef = useRef<string | null>(null);
  const offsetRef = useRef<Point>({ x: 0, y: 0 });
  const halfSizeRef = useRef<Point>({ x: 5, y: 8 });

  const [positions, setPositions] = useState<Record<string, Point>>({});
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
    id: string,
  ) => {
    const panel = panelRef.current;
    if (!panel) return;

    event.preventDefault();

    const panelRect = panel.getBoundingClientRect();
    const itemRect = event.currentTarget.getBoundingClientRect();

    halfSizeRef.current = {
      x: Math.min(49, (itemRect.width / 2 / panelRect.width) * 100),
      y: Math.min(49, (itemRect.height / 2 / panelRect.height) * 100),
    };

    const pointerX = ((event.clientX - panelRect.left) / panelRect.width) * 100;
    const pointerY = ((event.clientY - panelRect.top) / panelRect.height) * 100;

    let current = positions[id];

    if (!current) {
      const initialPoint: Point = {
        x:
          ((itemRect.left + itemRect.width / 2 - panelRect.left) /
            panelRect.width) *
          100,
        y:
          ((itemRect.top + itemRect.height / 2 - panelRect.top) /
            panelRect.height) *
          100,
      };
      current = initialPoint;
      setPositions((prev) => ({ ...prev, [id]: initialPoint }));
    }

    offsetRef.current = {
      x: pointerX - current.x,
      y: pointerY - current.y,
    };

    draggingIdRef.current = id;
    setDraggingId(id);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
    id: string,
  ) => {
    if (draggingIdRef.current !== id || !panelRef.current) return;

    const panelRect = panelRef.current.getBoundingClientRect();
    const pointerX = ((event.clientX - panelRect.left) / panelRect.width) * 100;
    const pointerY = ((event.clientY - panelRect.top) / panelRect.height) * 100;

    const { x: halfW, y: halfH } = halfSizeRef.current;
    const nextX = clamp(pointerX - offsetRef.current.x, halfW, 100 - halfW);
    const nextY = clamp(pointerY - offsetRef.current.y, halfH, 100 - halfH);

    setPositions((prev) => ({
      ...prev,
      [id]: { x: nextX, y: nextY },
    }));
  };

  const handlePointerUp = () => {
    draggingIdRef.current = null;
    setDraggingId(null);
  };

  return (
    <div className="room">
      <h3 className="room__header">{title}</h3>
      <div ref={panelRef} className="room__panel">
        <div
          className="room__block"
          style={{ backgroundImage: `url(${background})` }}
        />
        <div
          className="room__cabinet"
          style={{ backgroundImage: `url(${background})` }}
        >
          {items.map((item) => {
            const pos = positions[item.id];
            return (
              <div
                key={item.id}
                className={`room__item room__item--${item.size ?? "md"}`}
                data-id={item.id}
                data-placed={Boolean(pos)}
                data-dragging={draggingId === item.id}
                style={
                  pos ? { left: `${pos.x}%`, top: `${pos.y}%` } : undefined
                }
                onPointerDown={(e) => handlePointerDown(e, item.id)}
                onPointerMove={(e) => handlePointerMove(e, item.id)}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                <img
                  className="room__img"
                  src={item.icon}
                  alt={item.title}
                  draggable={false}
                />
                <span className="room__text">{item.fact}</span>
              </div>
            );
          })}
        </div>
        <RouterLink className="room-close" to="/" aria-label="Main page">
          X
        </RouterLink>
      </div>
    </div>
  );
};

export default Room;
