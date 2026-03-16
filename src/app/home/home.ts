import { Component } from '@angular/core';
import { Carousal } from "../carousal/carousal";
import { Accordian } from "../accordian/accordian";

@Component({
  selector: 'app-home',
  imports: [Carousal, Accordian],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
