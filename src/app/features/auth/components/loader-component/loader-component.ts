import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './loader-component.html',
  styleUrls: ['./loader-component.scss']
})
export class LoaderComponent {
  @Input() message: string = 'Preparando el servicio...';
  @Input() fullScreen: boolean = true;
}