import { createClient } from "@supabase/supabase-js";
import type { InsertWaitlist, WaitlistEntry, UpdateBusinessType, UpdateMessagesPerDay } from "@shared/schema";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export interface IStorage {
  createWaitlistEntry(entry: InsertWaitlist): Promise<WaitlistEntry>;
  updateBusinessType(id: number, data: UpdateBusinessType): Promise<WaitlistEntry | undefined>;
  updateMessagesPerDay(id: number, data: UpdateMessagesPerDay): Promise<WaitlistEntry | undefined>;
  getWaitlistCount(): Promise<number>;
}

export class SupabaseStorage implements IStorage {
  async createWaitlistEntry(entry: InsertWaitlist): Promise<WaitlistEntry> {
    const { data, error } = await supabase
      .from("waitlist")
      .insert({
        email: entry.email,
        business_type: null,
        messages_per_day: null
      })
      .select()
      .single();
    
    if (error) throw new Error(error.message);
    
    return {
      id: data.id,
      email: data.email,
      businessType: data.business_type,
      messagesPerDay: data.messages_per_day,
      createdAt: new Date(data.created_at)
    };
  }

  async updateBusinessType(id: number, data: UpdateBusinessType): Promise<WaitlistEntry | undefined> {
    const { data: updated, error } = await supabase
      .from("waitlist")
      .update({ business_type: data.businessType })
      .eq("id", id)
      .select()
      .single();
    
    if (error) return undefined;
    
    return {
      id: updated.id,
      email: updated.email,
      businessType: updated.business_type,
      messagesPerDay: updated.messages_per_day,
      createdAt: new Date(updated.created_at)
    };
  }

  async updateMessagesPerDay(id: number, data: UpdateMessagesPerDay): Promise<WaitlistEntry | undefined> {
    const { data: updated, error } = await supabase
      .from("waitlist")
      .update({ messages_per_day: data.messagesPerDay })
      .eq("id", id)
      .select()
      .single();
    
    if (error) return undefined;
    
    return {
      id: updated.id,
      email: updated.email,
      businessType: updated.business_type,
      messagesPerDay: updated.messages_per_day,
      createdAt: new Date(updated.created_at)
    };
  }

  async getWaitlistCount(): Promise<number> {
    const { count, error } = await supabase
      .from("waitlist")
      .select("*", { count: "exact", head: true });
    
    if (error) return 0;
    return count || 0;
  }
}

export const storage = new SupabaseStorage();
