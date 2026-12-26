import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

export interface UniverseProject {
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  category: string;
  status: string;
  technologies: { name: string; category?: string }[];
  accentColor: string | null;
  isFeatured: boolean;
}

interface UniverseProjectListResponse {
  items: UniverseProject[];
  nextCursor: string | null;
}

const REQUEST_TIMEOUT_MS = 8000;
const PROJECT_LIMIT = 6;

@Injectable({ providedIn: 'root' })
export class UniverseService {
  private cached: Promise<UniverseProject[]> | null = null;

  getUniverseUrl(): string {
    return environment.universeUrl;
  }

  projectUrl(slug: string): string {
    return `${environment.universeUrl}/projects/${encodeURIComponent(slug)}`;
  }

  exploreUrl(): string {
    return `${environment.universeUrl}/explore`;
  }

  worldUrl(): string {
    return `${environment.universeUrl}/world`;
  }

  /**
   * Fetches published projects from the Project Universe public API.
   * Result is cached for the session so the request fires at most once,
   * and failures resolve to an empty list so the portfolio never blocks.
   */
  getProjects(): Promise<UniverseProject[]> {
    if (!this.cached) {
      this.cached = this.fetchProjects().catch(() => []);
    }
    return this.cached;
  }

  private async fetchProjects(): Promise<UniverseProject[]> {
    const base = `${environment.universeApiUrl.replace(/\/+$/, '')}/api/public`;
    const urls = [
      `${base}/projects/featured?limit=${PROJECT_LIMIT}`,
      `${base}/projects?limit=${PROJECT_LIMIT}`,
    ];

    for (const url of urls) {
      try {
        const res = await fetch(url, {
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) continue;
        const data = (await res.json()) as UniverseProjectListResponse;
        const items = Array.isArray(data?.items) ? data.items : [];
        if (items.length > 0) return items.slice(0, PROJECT_LIMIT);
      } catch {
        // Try the next endpoint; if all fail the caller gets an empty list.
      }
    }
    return [];
  }
}
