import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent implements OnInit {

  // CounterAPI (https://counterapi.dev) — create a free workspace and paste
  // the values below. The counter stays hidden until a key is configured.
  private readonly counterWorkspace = 'shanushajahan';
  private readonly counterName = 'portfolio-visits';
  private readonly counterApiKey = '';

  visitorCount: number | null = null;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    if (this.counterApiKey) {
      this.trackVisit();
    }
  }

  get currentYear(): number {
    return new Date().getFullYear();
  }

  private async trackVisit() {
    const headers = { Authorization: `Bearer ${this.counterApiKey}` };
    const base = `https://api.counterapi.dev/v2/${this.counterWorkspace}/${this.counterName}`;

    try {
      await fetch(`${base}/up`, { headers });
      const res = await fetch(base, { headers });
      if (!res.ok) return;

      const data = await res.json();
      const count = data?.count ?? data?.value;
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
