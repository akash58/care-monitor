import { signal, inject, effect } from '@angular/core';
import { tap, catchError, of } from 'rxjs';
import { Item } from '../core/models/item.model';
import { ItemsService } from './items.service';

interface ItemsState {
  items: Item[];
  loading: boolean;
  error: string | null;
}

export class ItemsStore {
  private itemsService = inject(ItemsService);

  private state = signal<ItemsState>({
    items: [],
    loading: false,
    error: null
  });

  // Selectors - using for computed signals
  readonly items = () => this.state().items;
  readonly loading = () => this.state().loading;
  readonly error = () => this.state().error;

  constructor() {
    // items will auto-laod when store is created
    this.loadItems();
  }

  // Actions created
  readonly loadItems = () => {
    this.updateState({ loading: true, error: null });

    this.itemsService.getItems().subscribe({
      next: (items) => {
        this.updateState({ items, loading: false });
      },
      error: (error) => {
        this.updateState({ 
          error: 'Failed to load items', 
          loading: false 
        });
        console.error('Error loading items:', error);
      }
    });
  };

  private updateState(partialState: Partial<ItemsState>): void {
    this.state.update(state => ({ ...state, ...partialState }));
  }
}