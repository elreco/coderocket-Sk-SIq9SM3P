-- Migration: Create posts table for blog
-- Generated at: 2025-01-26
-- Enable UUID extension
create extension if not exists "uuid-ossp";
-- Create posts table
create table if not exists public.posts (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,
  cover_image text,
  reading_time integer,
  featured boolean default false,
  published boolean default true,
  tags text[],
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);
-- Create index on slug for faster lookups
create index posts_slug_idx on public.posts(slug);
-- Create index on created_at for sorting
create index posts_created_at_idx on public.posts(created_at desc);
-- Create index on featured for featured posts queries
create index posts_featured_idx on public.posts(featured) where featured = true;
-- Enable Row Level Security
alter table public.posts enable row level security;
-- RLS Policy: Anyone can view published posts
create policy "Anyone can view published posts"
  on public.posts for select
  using (published = true);
-- Function to update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;
-- Trigger to automatically update updated_at
create trigger set_updated_at
  before update on public.posts
  for each row
  execute function public.handle_updated_at();
-- Insert sample posts
insert into public.posts (title, slug, excerpt, content, cover_image, reading_time, featured, tags) values
(
  'Welcome to Minimal Blog',
  'welcome-to-minimal-blog',
  'Discover the beauty of simplicity in modern web design and content creation.',
  E'# Welcome to Minimal Blog\n\nWelcome to our minimal blog! We believe in the power of simplicity and clean design.\n\n## Our Philosophy\n\nLess is more. We focus on what truly matters: great content delivered in a beautiful, distraction-free environment.\n\n## What to Expect\n\n- Thoughtful articles on web development\n- Design inspiration and best practices\n- Practical tutorials and guides\n\nThank you for visiting. We hope you enjoy your stay!',
  'https://picsum.photos/id/1/1200/600',
  5,
  true,
  ARRAY['welcome', 'introduction', 'design']
),
(
  'The Art of Minimalism',
  'art-of-minimalism',
  'Exploring how less can be more in design, development, and life.',
  E'# The Art of Minimalism\n\nMinimalism is not about having less. It''s about making room for more of what matters.\n\n## In Design\n\nMinimal design focuses on:\n- Clear hierarchy\n- Generous whitespace\n- Purposeful typography\n- Intentional color choices\n\n## In Development\n\nWrite code that is:\n- Easy to understand\n- Simple to maintain\n- Efficient to execute\n\nRemember: Every line of code is a liability. Write only what you need.',
  'https://picsum.photos/id/20/1200/600',
  7,
  true,
  ARRAY['design', 'philosophy', 'minimalism']
),
(
  'Building with Modern Tools',
  'building-with-modern-tools',
  'A look at the tools and technologies that power modern web applications.',
  E'# Building with Modern Tools\n\nThe web development landscape has evolved dramatically.\n\n## Modern Stack\n\nToday''s projects benefit from:\n- React for UI components\n- TypeScript for type safety\n- Tailwind CSS for styling\n- Vite for blazing fast builds\n\n## Why These Tools?\n\nThey share common principles:\n- Developer experience first\n- Performance by default\n- Strong community support\n\nThese tools help us build faster and better.',
  'https://picsum.photos/id/180/1200/600',
  6,
  false,
  ARRAY['development', 'tools', 'web']
);