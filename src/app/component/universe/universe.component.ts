import {
  Component,
  ChangeDetectionStrategy,
  AfterViewInit,
  ChangeDetectorRef,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import {
  UniverseProject,
  UniverseService,
} from '../../services/universe.service';

type UniverseState = 'idle' | 'loading' | 'ready' | 'unavailable';

const HEX_COLOR = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const FALLBACK_ACCENT = '#22d3ee';

@Component({
  selector: 'app-universe',
  standalone: false,
  templateUrl: './universe.component.html',
  styleUrl: './universe.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UniverseComponent implements AfterViewInit, OnDestroy {
  @ViewChild('section') section?: ElementRef<HTMLElement>;

  state: UniverseState = 'idle';
  projects: UniverseProject[] = [];
  readonly skeletonSlots = [0, 1, 2, 3, 4, 5];

  constructor(
    private universe: UniverseService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngAfterViewInit(): void {
    const el = this.section?.nativeElement;
    if (!el || typeof IntersectionObserver === 'undefined') {
      this.load();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          this.load();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(el);
    this.observer = observer;
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private observer?: IntersectionObserver;

  get exploreUrl(): string {
    return this.universe.exploreUrl();
  }

  get worldUrl(): string {
    return this.universe.worldUrl();
  }

  projectUrl(project: UniverseProject): string {
    return this.universe.projectUrl(project.slug);
  }

  accentFor(project: UniverseProject): string {
    return project.accentColor && HEX_COLOR.test(project.accentColor)
      ? project.accentColor
      : FALLBACK_ACCENT;
  }

  techNames(project: UniverseProject): string[] {
    return (project.technologies ?? [])
      .slice(0, 3)
      .map((tech) => (typeof tech === 'string' ? tech : tech?.name))
      .filter((name): name is string => !!name);
  }

  label(value: string | null | undefined): string {
    if (!value) return '';
    return value.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  }

  private load(): void {
    if (this.state !== 'idle') return;
    this.state = 'loading';
    this.cdr.detectChanges();

    this.universe.getProjects().then((projects) => {
      this.projects = projects;
      this.state = projects.length > 0 ? 'ready' : 'unavailable';
      this.cdr.detectChanges();
    });
  }
}
