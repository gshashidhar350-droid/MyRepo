import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HttpClient} from '@angular/common/http';
import { Inject } from '@angular/core';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [Header],
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('my-first-app');
  httpClient:HttpClient=Inject(HttpClient);
  constructor(private httpClient1:HttpClient){

  }
  
  private url="http://localhost:8080/get"
  response:string='';
  callBackend(){
    this.httpClient1.get<Response>(this.url).subscribe((value)=>{
      this.response=value.res;
    });

  }
}
