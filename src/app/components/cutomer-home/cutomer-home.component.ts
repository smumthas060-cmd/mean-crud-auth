import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../models/custmer.model';

@Component({
  selector: 'app-cutomer-home',
  imports: [],
  templateUrl: './cutomer-home.component.html',
  styleUrl: './cutomer-home.component.css'
})
export class CutomerHomeComponent implements OnInit{

  customerName : string = '';
  customer : Customer | null = null
  constructor(private router: Router){}
  
  ngOnInit(): void {
    this.customer = localStorage.getItem("customer")? JSON.parse( localStorage.getItem("customer")!): null;
    console.log(this.customer);
    

  }

  logout(){
   if( window.confirm("ARE YOU SURE")){
    localStorage.clear();
    this.router.navigate(['/login'])
   }
    
  }
}
