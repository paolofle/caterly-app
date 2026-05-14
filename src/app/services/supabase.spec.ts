import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {

  private supabase = createClient(
    'TU_SUPABASE_URL',
    'TU_SUPABASE_ANON_KEY'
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