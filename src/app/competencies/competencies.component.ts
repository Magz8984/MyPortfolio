import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';

/**
 * Competencies: business domains and technology.
 *
 * Logos live in src/assets/logos/, named by company. All logos are official
 * files from each company's own site, brand page or press kit.
 *
 * PLACEHOLDERS: an entry with `logo: null` renders a dashed "Logo needed"
 * tile. Drop the official file into src/assets/logos/ and set `logo` to:
 *   - Redis      -> assets/logos/redis.svg       (redis.io trademark/brand page)
 *   - Midjourney -> assets/logos/midjourney.svg  (midjourney.com)
 */

interface Domain {
  company: string;
  logo: string | null;
  name: string;
  copy: string;
}

interface Tool {
  name: string;
  logo?: string | null;  // image tile; null = placeholder
  icon?: string;         // generic icon tile (Font Awesome class)
}

interface ToolGroup {
  label: string;
  tools: Tool[];
}

@Component({
  selector: 'app-competencies',
  template: `
<section class="competencies" id="competencies" aria-labelledby="competencies-title">
  <header class="intro reveal">
    <h2 id="competencies-title">Competencies</h2>
    <p>Ten years of building, applied across these industries and tools.</p>
  </header>

  <!-- Part 1: Business domains -->
  <div class="part">
    <div class="part-head reveal">
      <h3>Business Domains</h3>
      <p>I've built and shipped products in these industries.</p>
    </div>

    <ul class="domains">
      <li class="card domain reveal" *ngFor="let d of domains">
        <div class="domain-logo">
          <img *ngIf="d.logo; else domainPlaceholder" [src]="d.logo" [alt]="d.company + ' logo'">
          <ng-template #domainPlaceholder>
            <span class="placeholder" role="img" [attr.aria-label]="d.company + ' logo (placeholder)'">
              Logo needed: {{ d.company }}
            </span>
          </ng-template>
        </div>
        <h4>{{ d.name }}</h4>
        <p>{{ d.copy }}</p>
      </li>
    </ul>
  </div>

  <!-- Part 2: Technology -->
  <div class="part">
    <div class="part-head reveal">
      <h3>Technology</h3>
      <p>These are the tools I build with.</p>
    </div>

    <div class="groups">
      <div class="group reveal" *ngFor="let g of toolGroups">
        <h4 class="group-label">{{ g.label }}</h4>
        <ul class="tiles">
          <li class="card tile" *ngFor="let t of g.tools">
            <span class="tile-mark">
              <i *ngIf="t.icon" [class]="t.icon" aria-hidden="true"></i>
              <img *ngIf="!t.icon && t.logo" [src]="t.logo" [alt]="t.name + ' logo'">
              <span *ngIf="!t.icon && !t.logo" class="placeholder small" role="img"
                    [attr.aria-label]="t.name + ' logo (placeholder)'">Logo needed</span>
            </span>
            <span class="tile-name">{{ t.name }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>
`,
  styles: [`
:host {
  --c-bg: #FCFBF9;
  --c-text: #111827;
  --c-muted: #6b7280;
  --c-accent: #047857;
  --c-accent-soft: #E6F2EC;
  --c-border: rgba(17, 24, 39, 0.10);
  --c-shadow: 0 1px 2px rgba(17, 24, 39, 0.04), 0 4px 16px rgba(17, 24, 39, 0.05);
  --f-head: 'Plus Jakarta Sans', 'Inter', sans-serif;
  --f-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  display: block;
}

.competencies {
  background: var(--c-bg);
  color: var(--c-text);
  font-family: var(--f-body);
  padding: 96px 56px;
  scroll-margin-top: 24px;
}

h2, h3, h4 { font-family: var(--f-head); color: var(--c-text); margin: 0; }

.intro { max-width: 620px; margin-bottom: 72px; }
.intro h2 {
  font-size: 40px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  margin-bottom: 12px;
}
.intro p { font-size: 17px; line-height: 1.6; color: var(--c-muted); margin: 0; }

.part + .part { margin-top: 80px; }

.part-head { margin-bottom: 28px; }
.part-head h3 {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin-bottom: 6px;
}
.part-head p { font-size: 15px; color: var(--c-muted); margin: 0; }

ul { list-style: none; margin: 0; padding: 0; }

.card {
  background: #fff;
  border: 1px solid var(--c-border);
  border-radius: 16px;
  box-shadow: var(--c-shadow);
}

/* Domains */
.domains {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.domain {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 28px;
  transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
}
.domain:hover {
  transform: translateY(-2px);
  border-color: rgba(4, 120, 87, 0.25);
  box-shadow: 0 2px 4px rgba(17, 24, 39, 0.04), 0 12px 28px rgba(17, 24, 39, 0.08);
}

.domain-logo {
  height: 36px;
  display: flex;
  align-items: center;
  margin-bottom: 24px;
}
.domain-logo img { max-height: 32px; max-width: 132px; object-fit: contain; }

.domain h4 {
  display: inline-block;
  font-size: 13px;
  font-weight: 600;
  color: var(--c-accent);
  background: var(--c-accent-soft);
  border-radius: 999px;
  padding: 5px 12px;
  margin-bottom: 14px;
}
.domain p { font-size: 15px; line-height: 1.6; margin: 0; color: #374151; }

/* Technology */
.groups {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px 32px;
}

.group-label {
  font-family: var(--f-body);
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: var(--c-muted);
  margin-bottom: 12px;
}

.tiles {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 22px 12px 16px;
  text-align: center;
  transition: border-color .2s ease;
}

.tile-mark {
  height: 40px;
  display: grid;
  place-items: center;
}
.tile-mark img {
  height: 36px;
  width: auto;
  max-width: 96px;
  object-fit: contain;
  filter: grayscale(1) opacity(0.55);
  transition: filter .25s ease;
}
.tile-mark i {
  font-size: 26px;
  color: #9ca3af;
  transition: color .25s ease;
}

.tile-name { font-size: 13px; font-weight: 500; color: #374151; }

.tile:hover { border-color: rgba(4, 120, 87, 0.25); }
.tile:hover .tile-mark img { filter: none; }
.tile:hover .tile-mark i { color: var(--c-accent); }

/* Placeholders: clearly marked, swap for the official file */
.placeholder {
  display: inline-grid;
  place-items: center;
  height: 32px;
  padding: 0 12px;
  border: 1.5px dashed #d1d5db;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 500;
  color: #9ca3af;
  white-space: nowrap;
}
.placeholder.small { height: 36px; padding: 0 8px; font-size: 10px; }

/* Fade-in on scroll */
.reveal {
  opacity: 0;
  transform: translateY(12px);
  transition: opacity .6s ease, transform .6s ease;
}
.reveal.is-in { opacity: 1; transform: none; }
.domain.reveal.is-in { transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease; }

@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
  .domain, .domain:hover { transition: none; transform: none; }
}

/* Responsive */
@media (max-width: 1000px) {
  .domains { grid-template-columns: repeat(2, 1fr); }
  .groups { grid-template-columns: 1fr; }
}

@media (max-width: 640px) {
  .competencies { padding: 64px 24px; }
  .intro { margin-bottom: 48px; }
  .intro h2 { font-size: 32px; }
  .domains { grid-template-columns: 1fr; }
  .part + .part { margin-top: 56px; }
}
`]
})
export class CompetenciesComponent implements AfterViewInit, OnDestroy {
  domains: Domain[] = [
    {
      company: 'SEMA',
      logo: 'assets/logos/sema.png',
      name: 'Agentic AI',
      copy: 'AI agents that sell, support customers and get work done without a person stepping in.'
    },
    {
      company: 'SEMA',
      logo: 'assets/logos/sema.png',
      name: 'E-Commerce',
      copy: 'Commerce tools for African merchants, from first sale to scale.'
    },
    {
      company: 'Triply',
      logo: 'assets/logos/triply.jpg',
      name: 'Travel Tech',
      copy: 'Operating systems that run travel businesses.'
    },
    {
      company: 'M-TIBA (CarePay)',
      logo: 'assets/logos/mtiba.png',
      name: 'Health Tech',
      copy: 'Helped build M-TIBA at CarePay, a mobile health wallet that lets Kenyans save for, pay for and receive healthcare from their phones.'
    }
  ];

  toolGroups: ToolGroup[] = [
    {
      label: 'Data',
      tools: [
        { name: 'Databases', icon: 'fa-solid fa-database' },
        { name: 'Redis', logo: null } // PLACEHOLDER: add assets/logos/redis.svg
      ]
    },
    {
      label: 'Frameworks',
      tools: [
        { name: 'Vue', logo: 'assets/logos/vue.svg' },
        { name: 'Nuxt', logo: 'assets/logos/nuxt.svg' },
        { name: 'NestJS', logo: 'assets/logos/nestjs.svg' }
      ]
    },
    {
      label: 'AI & Machine Learning',
      tools: [
        { name: 'Machine Learning', icon: 'fa-solid fa-brain' },
        { name: 'Claude', logo: 'assets/logos/claude.svg' },
        { name: 'OpenAI', logo: 'assets/logos/openai.svg' }
      ]
    },
    {
      label: 'Creative AI',
      tools: [
        { name: 'ElevenLabs', logo: 'assets/logos/elevenlabs.svg' },
        { name: 'Midjourney', logo: null }, // PLACEHOLDER: add assets/logos/midjourney.svg
        { name: 'Higgsfield', logo: 'assets/logos/higgsfield.png' }
      ]
    }
  ];

  private observer: IntersectionObserver;

  constructor(private host: ElementRef) {}

  ngAfterViewInit() {
    const items: HTMLElement[] = Array.prototype.slice.call(
      this.host.nativeElement.querySelectorAll('.reveal')
    );

    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-in'));
      return;
    }

    this.observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.classList.add('is-in');
          setTimeout(() => el.style.transitionDelay = '', 900);
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    items.forEach((el, i) => {
      el.style.transitionDelay = (i % 3) * 80 + 'ms';
      this.observer.observe(el);
    });
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
