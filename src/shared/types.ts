import type { AnchorHTMLAttributes, ComponentType, ReactNode } from "react";
import type { THEME } from "./constants";
import type { ROLES } from "../entities/modal/roles";
import type { ROOM_BOXES } from "../entities/modal/roomBoxes";

export type Theme = (typeof THEME)[number];
export type UserRole = (typeof ROLES)[number]["role"];
export type AnimalRole = Extract<
  (typeof ROLES)[number],
  { message: string; room: string }
>;
export type AnimalRoom = Exclude<UserRole, "owner">;
export type RoomId = keyof typeof ROOM_BOXES;
export type RoomItem = (typeof ROOM_BOXES)[RoomId]["items"][number];

export interface AccessProps {
  params: { id: string };
  role?: UserRole | null;
}

export interface RouterProps {
  routes: Record<string, ComponentType<{ params?: Record<string, string> }>>;
}

export interface RoleSelectedProps {
  role: UserRole | null;
  onSelectRole: (role: UserRole) => void;
}

export interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export type MainPagesProps = RoleSelectedProps & ThemeToggleProps;

export interface RouterLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
}

interface RoomBoxItem {
  id: string;
  title: string;
  icon: string;
  size: string;
  fact: string;
}

export interface RoomConfig {
  title: string;
  background: string;
  items: readonly RoomBoxItem[];
}

export interface Point {
  x: number;
  y: number;
}
