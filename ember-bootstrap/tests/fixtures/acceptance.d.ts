import type { DSL } from '@ember/routing/lib/dsl';

interface Registry {
  register(fullName: string, factory: unknown): void;
}

export function mapAcceptanceRoutes(this: DSL): void;
export function registerAcceptanceFixtures(registry: Registry): void;
