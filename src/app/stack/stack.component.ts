import { Component } from '@angular/core';

interface Row {
  title: string;
  strong: string;
  sub: string;
  icon?: string;
}

@Component({
  selector: 'app-stack',
  templateUrl: './stack.component.html',
  styleUrls: ['./stack.component.css']
})
export class StackComponent {
  certifications: Row[] = [
    { title: 'Certified in', strong: 'Data Structures & Algorithms', sub: 'Computer science', icon: 'fa-solid fa-diagram-project' },
    { title: 'Certified in', strong: 'Java Programming', sub: 'Software development', icon: 'fa-brands fa-java' },
    { title: 'Certified in', strong: 'Android Programming', sub: 'Mobile development', icon: 'fa-brands fa-android' },
    { title: 'Certified in', strong: 'VB.NET Programming', sub: 'Institute of Advanced Technology', icon: 'fa-solid fa-code' },
    { title: 'Certified in', strong: 'Digital Marketing', sub: 'SEO, SEM and social media', icon: 'fa-solid fa-bullhorn' }
  ];
}
