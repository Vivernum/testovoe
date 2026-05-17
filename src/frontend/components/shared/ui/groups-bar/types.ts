import type { TFilteredGroups } from "../../../../types"

export type GroupsBarProps = Omit<TFilteredGroups, 'subGroups'> & {
  callback: (value: number | null) => void
};