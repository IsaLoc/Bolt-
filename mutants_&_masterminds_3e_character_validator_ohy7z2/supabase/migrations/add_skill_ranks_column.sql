/*
  # Add skill_ranks column to characters table
  
  1. Changes
    - Add skill_ranks JSONB column to store array of SkillRank objects
    - Set default to empty array
    - Add comment explaining structure
  
  2. Structure
    skill_ranks: [{ skillId: string, ranks: number }]
*/

-- Add skill_ranks column if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'characters' AND column_name = 'skill_ranks'
  ) THEN
    ALTER TABLE characters 
    ADD COLUMN skill_ranks JSONB DEFAULT '[]'::jsonb;
    
    COMMENT ON COLUMN characters.skill_ranks IS 
    'Array of skill ranks: [{ skillId: string, ranks: number }]';
  END IF;
END $$;