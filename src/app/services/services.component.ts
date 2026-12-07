import { Component } from '@angular/core';

interface Service {
  title: string;
  icon: string;
  summary: string;
  detail: string;
  tools: string[];
}

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  open = 0;

  services: Service[] = [
    {
      title: 'Fullstack development',
      icon: 'fa-solid fa-code',
      summary: 'Backend and frontend, designed and built end to end.',
      detail: 'Most apps are split into a backend and a frontend. I build both, from APIs and data models to the interface your users touch, so the pieces fit together from day one.',
      tools: ['React', 'Vue', 'Angular', 'Node.js', 'Spring Boot']
    },
    {
      title: 'Mobile app development',
      icon: 'fa-solid fa-mobile-screen',
      summary: 'Android apps that keep customers engaged.',
      detail: 'I have designed and shipped Android apps across games, social networks and e-health platforms, for established companies and startups alike.',
      tools: ['Android', 'Java', 'Firebase']
    },
    {
      title: 'Web design',
      icon: 'fa-solid fa-pen-ruler',
      summary: 'User journeys shaped through wireframes and prototypes.',
      detail: 'Web design is central to an organisation\'s online success. I map user journeys with wireframes, then prototype and iterate with clients until the experience feels right.',
      tools: ['Wireframing', 'Prototyping', 'HTML & CSS', 'Bootstrap']
    },
    {
      title: 'Cloud infrastructure',
      icon: 'fa-solid fa-cloud',
      summary: 'Secure, cost-effective architectures that scale.',
      detail: 'I have worked with AWS and GCP on corporate and personal projects, designing secure and robust cloud architectures that grow with the business.',
      tools: ['AWS', 'GCP', 'Firebase', 'PostgreSQL']
    },
    {
      title: 'Digital marketing',
      icon: 'fa-solid fa-bullhorn',
      summary: 'Online presence plans with clear, measurable KPIs.',
      detail: 'To win and keep customers you need to be found online. I plan SEO, SEM and social media work around clear, achievable KPIs agreed with you up front.',
      tools: ['SEO', 'SEM', 'Social media']
    },
    {
      title: 'Content writing',
      icon: 'fa-solid fa-feather',
      summary: 'Blog posts on startups, products and experience.',
      detail: 'A blog is a handy tool for engagement and acquisition. I write about startup issues, product reviews and personal experience, and I publish regularly on Medium.',
      tools: ['Blogging', 'Product reviews', 'Medium']
    }
  ];

  toggle(i: number) {
    this.open = this.open === i ? -1 : i;
  }
}
