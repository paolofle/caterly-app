import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {

  private supabase = createClient(
    'https://zeaicasugpttxqmuorfz.supabase.co',
    'sb_publishable_dWHvLYPjgNBFbvN_szpMNQ_J3vx0uvP'
  );

  constructor() {}

  async getMenuItems() {
    return await this.supabase
      .from('menu_items')
      .select('*');
  }

  async createBooking(data: any) {
    return await this.supabase
      .from('bookings')
      .insert(data);
  }
}