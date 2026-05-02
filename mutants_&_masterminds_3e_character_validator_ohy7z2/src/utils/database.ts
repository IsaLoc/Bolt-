import { supabase, Character } from '../lib/supabase';

/**
 * Save a character to Supabase
 */
export async function saveCharacter(
  character: Omit<Character, 'id' | 'created_at' | 'updated_at'>
): Promise<{ success: boolean; data?: Character; error?: string }> {
  try {
    // Check if Supabase is initialized
    if (!supabase) {
      console.error('Supabase not initialized');
      return { 
        success: false, 
        error: 'Database connection not available. Please configure Supabase credentials.' 
      };
    }

    const { data, error } = await supabase
      .from('characters')
      .insert([character])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (err) {
    console.error('Save error:', err);
    return { 
      success: false, 
      error: err instanceof Error ? err.message : 'Failed to save character' 
    };
  }
}

/**
 * Get all characters from Supabase
 */
export async function getCharacters(): Promise<{
  success: boolean;
  data: Character[];
  error?: string;
}> {
  try {
    // Check if Supabase is initialized
    if (!supabase) {
      console.error('Supabase not initialized');
      return { 
        success: false, 
        error: 'Database connection not available', 
        data: [] 
      };
    }

    const { data, error } = await supabase
      .from('characters')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Supabase error:', error);
      return { success: false, error: error.message, data: [] };
    }

    return { success: true, data: data || [] };
  } catch (err) {
    console.error('Fetch error:', err);
    return { 
      success: false, 
      error: 'Failed to fetch characters', 
      data: [] 
    };
  }
}

/**
 * Delete a character from Supabase
 */
export async function deleteCharacter(id: string): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    // Check if Supabase is initialized
    if (!supabase) {
      console.error('Supabase not initialized');
      return { 
        success: false, 
        error: 'Database connection not available' 
      };
    }

    const { error } = await supabase
      .from('characters')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase error:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error('Delete error:', err);
    return { 
      success: false, 
      error: 'Failed to delete character' 
    };
  }
}

/**
 * Update a character in Supabase
 */
export async function updateCharacter(
  id: string,
  updates: Partial<Omit<Character, 'id' | 'created_at' | 'updated_at'>>
): Promise<{ success: boolean; data?: Character; error?: string }> {
  try {
    // Check if Supabase is initialized
    if (!supabase) {
      console.error('Supabase not initialized');
      return { 
        success: false, 
        error: 'Database connection not available' 
      };
    }

    const { data, error } = await supabase
      .from('characters')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (err) {
    console.error('Update error:', err);
    return { 
      success: false, 
      error: 'Failed to update character' 
    };
  }
}
