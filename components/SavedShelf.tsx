"use client";
import Link from "next/link";
import type { Plant } from "@/lib/catalog";
import { useSavedPlants } from "@/lib/useSavedPlants";
export function SavedShelf({plants}:{plants:Plant[]}) {
  const {saved}=useSavedPlants(plants);
  const items=plants.filter(plant=>saved.includes(plant.slug));
  return <div className="shelf-list">{items.length?items.map(plant=><Link key={plant.slug} href={"/herbarium/"+plant.slug} className="shelf-chip"><span>{plant.icon}</span><b>{plant.name}</b><small>{plant.group}</small></Link>):<p className="muted small">Save a specimen to keep it on this device.</p>}</div>;
}
