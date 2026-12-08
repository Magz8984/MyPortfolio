import { Component } from '@angular/core';

interface Venture {
  name: string;
  years: string;
  role: string;
  description: string;
  highlight: string;
  logo?: string;
  link?: { href: string; label: string };
}

@Component({
  selector: 'app-ventures',
  templateUrl: './ventures.component.html',
  styleUrls: ['./ventures.component.css']
})
export class VenturesComponent {
  ventures: Venture[] = [
    {
      name: 'SEMA',
      logo: 'assets/ventures/sema.png',
      years: '2026 – present',
      role: 'Founder & CEO',
      description: 'In university I sold shoes and wrapped laptops to pay my way, and I lost sales because I replied to customers too slowly and couldn\'t afford to restock. SEMA is the tool I wish I\'d had. It\'s an AI-powered commerce engine that answers customers, takes payment and dispatches delivery for African merchants. In its first 30 days, 65 merchants moved $3,800 through it.',
      highlight: '65 merchants moved $3,800 through it in its first 30 days',
      link: { href: 'https://sema.works', label: 'sema.works' }
    },
    {
      name: 'Triply',
      logo: 'assets/ventures/triply.jpg',
      years: '2021 – 2026',
      role: 'Co-Founder & CTO',
      description: 'The operating system for travel businesses in Africa.',
      highlight: 'Raised over $5.5M',
      link: { href: 'https://triply.co', label: 'triply.co' }
    },
    {
      name: 'Boda Care',
      years: '2019 – 2021',
      role: 'Founder',
      description: 'Save-now-pay-later insurance for motorcycle riders, paid in daily instalments.',
      highlight: 'Acquired by a Kenyan insurance underwriter'
    }
  ];
}
