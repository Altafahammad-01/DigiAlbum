import type { Template } from '../types';
import { grid } from './grid';
import { polaroid } from './polaroid';

export const templates: readonly Template[] = [grid, polaroid];

export function getTemplate(id: string): Template {
  const found = templates.find((t) => t.id === id);
  if (!found) throw new Error(`Unknown template: ${id}`);
  return found;
}
