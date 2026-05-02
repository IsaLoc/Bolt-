-- Drop existing table if you need to recreate it
-- DROP TABLE IF EXISTS characters;

-- Create characters table with abilities and advantages
CREATE TABLE IF NOT EXISTS characters (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  power_level INTEGER NOT NULL CHECK (power_level >= 1 AND power_level <= 20),
  
  -- Abilities (8 core stats)
  strength INTEGER NOT NULL DEFAULT 0 CHECK (strength >= 0),
  stamina INTEGER NOT NULL DEFAULT 0 CHECK (stamina >= 0),
  agility INTEGER NOT NULL DEFAULT 0 CHECK (agility >= 0),
  dexterity INTEGER NOT NULL DEFAULT 0 CHECK (dexterity >= 0),
  fighting INTEGER NOT NULL DEFAULT 0 CHECK (fighting >= 0),
  intellect INTEGER NOT NULL DEFAULT 0 CHECK (intellect >= 0),
  awareness INTEGER NOT NULL DEFAULT 0 CHECK (awareness >= 0),
  presence INTEGER NOT NULL DEFAULT 0 CHECK (presence >= 0),
  
  -- Total defenses (calculated: ability + ranks + advantages)
  dodge INTEGER NOT NULL CHECK (dodge >= 0),
  parry INTEGER NOT NULL CHECK (parry >= 0),
  fortitude INTEGER NOT NULL CHECK (fortitude >= 0),
  toughness INTEGER NOT NULL CHECK (toughness >= 0),
  will INTEGER NOT NULL CHECK (will >= 0),
  
  -- Manual defense ranks (bought separately from abilities)
  dodge_ranks INTEGER NOT NULL DEFAULT 0 CHECK (dodge_ranks >= 0),
  parry_ranks INTEGER NOT NULL DEFAULT 0 CHECK (parry_ranks >= 0),
  fortitude_ranks INTEGER NOT NULL DEFAULT 0 CHECK (fortitude_ranks >= 0),
  toughness_ranks INTEGER NOT NULL DEFAULT 0 CHECK (toughness_ranks >= 0),
  will_ranks INTEGER NOT NULL DEFAULT 0 CHECK (will_ranks >= 0),
  
  -- Advantages (stored as JSONB array)
  -- Format: [{ "advantageId": "defensive-roll", "ranks": 3 }, ...]
  advantages JSONB NOT NULL DEFAULT '[]'::jsonb,
  
  is_valid BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create index on name for faster searches
CREATE INDEX IF NOT EXISTS idx_characters_name ON characters(name);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_characters_created_at ON characters(created_at DESC);

-- Create GIN index on advantages for faster JSONB queries
CREATE INDEX IF NOT EXISTS idx_characters_advantages ON characters USING GIN (advantages);

-- Enable Row Level Security
ALTER TABLE characters ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations for now (adjust based on your auth needs)
DROP POLICY IF EXISTS "Allow all operations on characters" ON characters;
CREATE POLICY "Allow all operations on characters" ON characters
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc', NOW());
  RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_characters_updated_at ON characters;
CREATE TRIGGER update_characters_updated_at
  BEFORE UPDATE ON characters
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
