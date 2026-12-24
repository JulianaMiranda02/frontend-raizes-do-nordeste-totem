import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-volte-sempre',
  templateUrl: './volte-sempre.component.html',
  styleUrls: ['./volte-sempre.component.css']
})

export class VolteSempreComponent implements OnInit {

  constructor( private router: Router,){}

  // Depois de 5 segundos volta para tela inicial
  ngOnInit(): void {
    setTimeout(()=>{
      this.router.navigate(['/inicio']);
    } ,5000)
  }

}
