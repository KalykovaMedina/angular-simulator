import { Component, OnInit} from '@angular/core';
import {DatePipe }  from '@angular/common';
import { Color } from '../enums/Color';
import { Collection } from './collection';
import { IService } from '../interfaces/IService';
import { FormsModule } from '@angular/forms';
import { from } from 'rxjs';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [FormsModule , DatePipe], 
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit{
  public companyName: string = 'РУМТИБЕТ';
    
  services: IService[] = [
    {
      image: "/images/icon-guide.png",
      id: 1,
      title: 'Опытный гид',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      image: "/images/icon-safety.png",
      id: 2,
      title: 'Безопасный поход',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      image: "/images/icon-price.png",
      id: 3,
      title: 'Лояльные цены',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
  ];

  public location: string='';
  public date: string='';
  public participants: string ='';

  public currentDate: Date = new Date();
  public clickCount: number = 0;
  public showTimer: boolean = true;
  public liveText: string = '';
  public isLoading: boolean = true;


  constructor() {
    this.saveLastVisit();
    this.saveVisitCount();
    const numberCollection = new Collection<number>([1, 2, 3, 4, 5]);
    numberCollection.replaceItem(3, 26);
    console.log(numberCollection.getAllElements());

    const stringCollection = new Collection<string>(['1', '2', '3', '4', '5']);
  }
  startTimer(): void{
    setInterval(()=> {
      this.currentDate = new Date();
    }, 1000);
  }

  ngOnInit(): void{
    this.startTimer();
    setTimeout(()=> {
      this.isLoading = false
    },2000)
}

toggleView(): void{
  this.showTimer = !this.showTimer;
}

public increaseCount(): void {
  this.clickCount++ 
  }

public  decreaseCount(): void{
    if(this.clickCount > 0){
          this.clickCount --
    }
  }


  public isPrimaryColor(color: Color): boolean {
    return color === Color.Blue || color === Color.Green || color === Color.Red;
  }

  private saveLastVisit(): void {
    const currenDate = new Date();
    localStorage.setItem('last-visit', currenDate.toISOString());
  }

  private saveVisitCount(): void {
    const savedVisitCount = localStorage.getItem('visit-count');
    let count = 0;
    if (savedVisitCount) {
      count = Number(savedVisitCount) + 1;
    } else {
      count++;
    }
    localStorage.setItem('visit-count', String(count));
  }


}
