import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent implements OnInit {

  visitorCount: number | null = null;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    if (environment.counterWorkspace && environment.counterName) {
      this.trackVisit();
    }
  }

  get currentYear(): number {
    return new Date().getFullYear();
  }

  private async trackVisit() {
    const headers: Record<string, string> = {};
    if (environment.counterApiKey) {
      headers['Authorization'] = `Bearer ${environment.counterApiKey}`;
    }
    const base = `https://api.counterapi.dev/v2/${environment.counterWorkspace}/${environment.counterName}`;

    try {
      await fetch(`${base}/up`, { headers });
      const res = await fetch(base, { headers });
      if (!res.ok) return;

      const data = await res.json();
      const count = data?.data?.up_count ?? data?.count ?? data?.value;
      if (typeof count === 'number') {
        this.visitorCount = count;
        this.cdr.detectChanges();
      }
    } catch {
      // Counter is best-effort — never break the footer over analytics.
    }
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

}
