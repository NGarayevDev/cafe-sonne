-- ============================================
-- Café Sonne Oberstaufen — Supabase Schema
-- Run this in: Supabase > SQL Editor > New query
-- ============================================

-- Reservations table
CREATE TABLE IF NOT EXISTS reservations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  guests TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  locale TEXT DEFAULT 'de'
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied')),
  locale TEXT DEFAULT 'de'
);

-- Menu items table (for admin panel)
CREATE TABLE IF NOT EXISTS menu_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  category TEXT NOT NULL,
  name_de TEXT NOT NULL,
  name_en TEXT NOT NULL,
  description_de TEXT,
  description_en TEXT,
  price TEXT NOT NULL,
  emoji TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0
);

-- Gallery images table (for admin panel)
CREATE TABLE IF NOT EXISTS gallery_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  url TEXT NOT NULL,
  caption_de TEXT,
  caption_en TEXT,
  sort_order INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT TRUE
);

-- ============================================
-- Row Level Security (RLS)
-- ============================================

ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Allow public INSERT (forms)
CREATE POLICY "Anyone can create reservation" ON reservations
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can create contact message" ON contact_messages
  FOR INSERT WITH CHECK (true);

-- Allow public SELECT for menu and gallery
CREATE POLICY "Anyone can view menu items" ON menu_items
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view gallery images" ON gallery_images
  FOR SELECT USING (is_visible = true);

-- ============================================
-- Sample menu data
-- ============================================

INSERT INTO menu_items (category, name_de, name_en, description_de, description_en, price, emoji, sort_order) VALUES
  ('breakfast', 'Allgäuer Frühstücksbrettl', 'Allgäu Breakfast Board', 'Käse, Wurst, Butter, Marmelade, Brot', 'Cheese, sausage, butter, jam, bread', '9,90 €', '🥐', 1),
  ('breakfast', 'Rührei mit Allgäuer Bergkäse', 'Scrambled Eggs with Allgäu Mountain Cheese', 'Mit Schnittlauch und Toast', 'With chives and toast', '8,50 €', '🥚', 2),
  ('mains', 'Bergkäse-Schupfnudeln', 'Mountain Cheese Potato Noodles', 'Mit gebräunter Butter und Röstzwiebeln', 'With brown butter and fried onions', '13,90 €', '🍽️', 1),
  ('mains', 'Schnitzel nach Wiener Art', 'Viennese Schnitzel', 'Mit Kartoffelsalat oder Pommes', 'With potato salad or fries', '16,90 €', '🥩', 2),
  ('desserts', 'Kaiserschmarrn', 'Kaiserschmarrn', 'Mit Zwetschgenröster und Puderzucker', 'With plum compote and powdered sugar', '9,90 €', '🍮', 1),
  ('desserts', 'Germknödel', 'Yeast Dumpling', 'Mit Vanillesauce und Mohn', 'With vanilla sauce and poppy seeds', '8,50 €', '🥟', 2),
  ('drinks', 'Espresso', 'Espresso', 'Doppelt geröstet', 'Double roasted', '2,50 €', '☕', 1),
  ('drinks', 'Weißbier', 'Wheat Beer', '0,5 l – Hefeweizen', '0.5 l – Hefeweizen', '4,20 €', '🍺', 2);
