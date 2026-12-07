import { Component } from '@angular/core';

interface Article {
  outlet: string;
  date: string;
  title: string;
  url: string;
}

@Component({
  selector: 'app-press',
  templateUrl: './press.component.html',
  styleUrls: ['./press.component.css']
})
export class PressComponent {
  articles: Article[] = [
    {
      outlet: 'Business Daily',
      date: '25 Apr 2024',
      title: 'How duo made travel tech venture investor-ready',
      url: 'https://www.businessdailyafrica.com/bd/corporate/enterprise/how-duo-made-travel-tech-venture-investor-ready--6126452'
    },
    {
      outlet: 'Business Daily',
      date: '2 Apr 2024',
      title: 'Local travel start-up Triply bags Sh65.8m funding from Y Combinator',
      url: 'https://www.businessdailyafrica.com/bd/corporate/technology/local-travel-start-up-triply-bags-funding-from-y-combinator-6004648'
    },
    {
      outlet: 'CIO Africa',
      date: '2 Apr 2024',
      title: 'Triply.co Secures $500,000 Investment From Y Combinator',
      url: 'https://cioafrica.co/kenyas-travel-tech-startup-triply-co-secures-500000-from-y-combinator/'
    }
  ];
}
