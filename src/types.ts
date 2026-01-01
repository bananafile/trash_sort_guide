import type { ReactNode } from 'react';

export interface SubItem {
  id: string;
  title: string;
  description: string;
}

export interface TrashCategory {
  id: string;
  label: string;
  icon: ReactNode;
  color: string;
  subItems: SubItem[];
}