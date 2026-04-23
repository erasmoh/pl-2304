import propertiesData from '@/data/properties.json';
import type { Property } from './types';

const properties = propertiesData as Property[];

export async function getAllProperties(): Promise<Property[]> {
  return [...properties].sort((a, b) =>
    b.created_at.localeCompare(a.created_at),
  );
}

export async function getPropertyById(id: string): Promise<Property | null> {
  return properties.find((p) => p.id === id) ?? null;
}
