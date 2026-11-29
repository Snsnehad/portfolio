// Explicit .ts extensions: this module is also loaded by vite.config.ts (Node), not just the app bundle.
import { projectById, projects } from './projects.ts';
import { skillById, skills } from './skills.ts';
import { stations } from './stations.ts';
import type { ItemId, ProjectId, SkillId, StationId } from './types.ts';

export * from './types.ts';
export { profile } from './profile.ts';
export { roles, roleById } from './experience.ts';
export { projects, projectById } from './projects.ts';
export { skills, skillById } from './skills.ts';
export { stations } from './stations.ts';
export { routeMetas, metaFor, NOT_FOUND_META, type RouteMeta } from './seo.ts';

const skillIds = new Set<string>(skills.map((s) => s.id));
const projectIds = new Set<string>(projects.map((p) => p.id));
const stationIds = new Set<string>(Object.keys(stations));

export const isSkill = (id: string): id is SkillId => skillIds.has(id);
export const isProject = (id: string): id is ProjectId => projectIds.has(id);
export const isStation = (id: string): id is StationId => stationIds.has(id);
export const isItemId = (id: string): id is ItemId => isSkill(id) || isProject(id) || isStation(id);

export function titleOf(id: ItemId): string {
  if (isSkill(id)) return skillById[id].title;
  if (isProject(id)) return projectById[id].title;
  return stations[id].label;
}
