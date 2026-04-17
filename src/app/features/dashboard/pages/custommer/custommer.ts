import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { ThemeService } from '../../../../core/aplication/services/theme.service';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, MatInputModule, MatChipsModule],
  templateUrl: './custommer.html',
  styleUrls: ['./custommer.scss']
})
export class Custommer implements OnInit {
  public themeService = inject(ThemeService);
  userName: string = '';

  ngOnInit(): void {
    const session = JSON.parse(localStorage.getItem('user_session') || '{}');
    this.userName = session.userName;
  }
}