import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  // Official logos in assets/logos/. logo: null renders a marked placeholder.
  // Official logos in assets/logos/ (from each organisation's own site;
  // Google for Startups supplied by Collins). Set logo: null to show a
  // marked "Logo needed" placeholder. height = visual size balance in px.
  programLogos = [
    { name: 'Y Combinator', logo: 'assets/logos/y-combinator.svg', height: 30 },
    { name: '500 Global', logo: 'assets/logos/500-global.svg', height: 20 },
    { name: 'Google for Startups', logo: 'assets/logos/google-for-startups.jpg', height: 22 },
    { name: 'Baobab Network', logo: 'assets/logos/baobab-network.png', height: 42 },
    { name: 'Pariti', logo: 'assets/logos/pariti.svg', height: 24 },
    { name: 'E4Impact', logo: 'assets/logos/e4impact.png', height: 30 }
  ];

  pillars = [
    { icon: 'fa-solid fa-cube', title: 'Build products', text: 'I take an idea to a shipped product fast, from architecture to launch.' },
    { icon: 'fa-solid fa-people-group', title: 'Lead teams', text: 'I\'ve run engineering as CTO and now lead a company as CEO.' },
    { icon: 'fa-solid fa-store', title: 'Grow markets', text: 'I\'ve sold directly to African SMEs and know what they actually pay for.' }
  ];
}
