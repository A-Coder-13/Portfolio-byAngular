import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './nav/nav';
import { Hero } from './hero/hero';
import { About } from './about/about';
import { Services } from './services/services';
import { Portfolio } from './portfolio/portfolio';
import { WhyChooseMe } from './why-choose-me/why-choose-me';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Nav,Hero,About,Services,Portfolio,WhyChooseMe,Contact,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio_web');
}
