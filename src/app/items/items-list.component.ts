
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { ItemsStore } from './items.store';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatListModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  templateUrl: './items-list.component.html',
  styleUrl: './items-list-component.scss',
  providers: [ItemsStore]
})
export class ItemsListComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  public itemsStore = inject(ItemsStore);

  currentUser$ = this.authService.currentUser$;
  items = this.itemsStore.items;
  loading = this.itemsStore.loading;
  error = this.itemsStore.error;

  ngOnInit(): void {
  }

  reloadItems(): void {
    this.itemsStore.loadItems();
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  logout(): void {
    this.authService.logout();
  }
}