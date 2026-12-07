import { Component } from '@angular/core';

interface Row {
  title: string;
  strong: string;
  sub: string;
  logo?: string;
  icon?: string;
}

@Component({
  selector: 'app-stack',
  templateUrl: './stack.component.html',
  styleUrls: ['./stack.component.css']
})
export class StackComponent {
  stack: Row[] = [
    { title: 'Backend APIs with', strong: 'Java & Spark', sub: 'Microservices on PostgreSQL / MySQL', logo: 'assets/java.png' },
    { title: 'Mobile apps on', strong: 'Android', sub: 'Games, social and e-health apps', logo: 'assets/android.jpg' },
    { title: 'Web apps with', strong: 'Angular', sub: 'Single-page apps, including this site', logo: 'assets/angular.png' },
    { title: 'Realtime products on', strong: 'Firebase', sub: 'Realtime DB, Cloud Functions, ML Kit', logo: 'assets/firebase.png' }
  ];

  certifications: Row[] = [
    { title: 'Certified in', strong: 'Data Structures & Algorithms', sub: 'Computer science', icon: 'fa-solid fa-diagram-project' },
    { title: 'Certified in', strong: 'Java Programming', sub: 'Software development', icon: 'fa-brands fa-java' },
    { title: 'Certified in', strong: 'Android Programming', sub: 'Mobile development', icon: 'fa-brands fa-android' },
    { title: 'Certified in', strong: 'VB.NET Programming', sub: 'Institute of Advanced Technology', icon: 'fa-solid fa-code' },
    { title: 'Certified in', strong: 'Digital Marketing', sub: 'SEO, SEM and social media', icon: 'fa-solid fa-bullhorn' }
  ];
}
