/**
 * MAOMAO — Database Seed Script
 *
 * Populates Supabase with all 20 plants from the mock data.
 * Uses the SERVICE ROLE KEY — run server-side only, never in browser.
 *
 * Usage:
 *   npx tsx scripts/seed.ts
 *
 * Prerequisites:
 *   1. Run supabase/migrations/001_initial_schema.sql in Supabase SQL Editor
 *   2. Fill NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
 */

import { config } from "dotenv";
import { resolve } from "path";
import { createClient } from "@supabase/supabase-js";
import { PLANTS } from "../src/data/plants";

// Load .env.local
config({ path: resolve(process.cwd(), ".env.local") });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "❌  Missing env vars. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local"
  );
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function seed() {
  console.log(`\n🌿  MAOMAO seed — ${PLANTS.length} plants\n`);

  for (const plant of PLANTS) {
    console.log(`  → ${plant.common_name} (${plant.scientific_name})`);

    // ── 1. Upsert plant row ──────────────────────────────────
    const { data: plantRow, error: plantErr } = await supabase
      .from("plants")
      .upsert(
        {
          slug: plant.slug,
          scientific_name: plant.scientific_name,
          common_name: plant.common_name,
          family: plant.family,
          genus: plant.genus,
          description: plant.description,
          image_url: plant.image_url,
          habitat: plant.habitat,
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single();

    if (plantErr || !plantRow) {
      console.error(`    ✗  plant upsert failed:`, plantErr?.message);
      continue;
    }

    const plantId = plantRow.id;

    // ── 2. Delete existing child rows (idempotent re-seed) ───
    await Promise.all([
      supabase.from("plant_parts").delete().eq("plant_id", plantId),
      supabase.from("plant_uses").delete().eq("plant_id", plantId),
      supabase.from("plant_safety").delete().eq("plant_id", plantId),
      supabase.from("plant_properties").delete().eq("plant_id", plantId),
      supabase.from("sources").delete().eq("plant_id", plantId),
    ]);

    // ── 3. Parts ────────────────────────────────────────────
    if (plant.parts.length > 0) {
      const { error } = await supabase.from("plant_parts").insert(
        plant.parts.map((p) => ({
          plant_id: plantId,
          part_name: p.part_name,
          description: p.description,
        }))
      );
      if (error) console.error(`    ✗  parts:`, error.message);
    }

    // ── 4. Uses ─────────────────────────────────────────────
    if (plant.uses.length > 0) {
      const { error } = await supabase.from("plant_uses").insert(
        plant.uses.map((u) => ({
          plant_id: plantId,
          category: u.category,
          description: u.description,
          evidence_level: u.evidence_level,
        }))
      );
      if (error) console.error(`    ✗  uses:`, error.message);
    }

    // ── 5. Safety ───────────────────────────────────────────
    if (plant.safety.length > 0) {
      const { error } = await supabase.from("plant_safety").insert(
        plant.safety.map((s) => ({
          plant_id: plantId,
          warning: s.warning,
          interaction: s.interaction,
          contraindication: s.contraindication,
        }))
      );
      if (error) console.error(`    ✗  safety:`, error.message);
    }

    // ── 6. Properties ───────────────────────────────────────
    if (plant.properties.length > 0) {
      const { error } = await supabase.from("plant_properties").insert(
        plant.properties.map((p) => ({
          plant_id: plantId,
          property: p.property,
          description: p.description,
          evidence_level: p.evidence_level,
        }))
      );
      if (error) console.error(`    ✗  properties:`, error.message);
    }

    // ── 7. Sources ──────────────────────────────────────────
    if (plant.sources.length > 0) {
      const { error } = await supabase.from("sources").insert(
        plant.sources.map((s) => ({
          plant_id: plantId,
          source_name: s.source_name,
          source_url: s.source_url,
          source_type: s.source_type,
          publication_date: s.publication_date ?? null,
        }))
      );
      if (error) console.error(`    ✗  sources:`, error.message);
    }

    // ── 8. Tags ─────────────────────────────────────────────
    if (plant.tags.length > 0) {
      for (const tagName of plant.tags) {
        // Upsert tag
        const { data: tagRow, error: tagErr } = await supabase
          .from("tags")
          .upsert({ name: tagName }, { onConflict: "name" })
          .select("id")
          .single();

        if (tagErr || !tagRow) {
          console.error(`    ✗  tag "${tagName}":`, tagErr?.message);
          continue;
        }

        // Upsert plant_tag junction
        await supabase
          .from("plant_tags")
          .upsert({ plant_id: plantId, tag_id: tagRow.id });
      }
    }

    console.log(`    ✓  done`);
  }

  console.log("\n✅  Seed complete.\n");
}

seed().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
