import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniverseComponent } from './universe.component';
import { UniverseService } from '../../services/universe.service';

describe('UniverseComponent', () => {
  let component: UniverseComponent;
  let fixture: ComponentFixture<UniverseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UniverseComponent],
      providers: [
        {
          provide: UniverseService,
          useValue: {
            getProjects: () => Promise.resolve([]),
            exploreUrl: () => 'https://example.com/explore',
            worldUrl: () => 'https://example.com/world',
            projectUrl: (slug: string) => `https://example.com/projects/${slug}`,
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(UniverseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
