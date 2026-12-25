"use client";
import { Bookmark } from "lucide-react";
import type { Plant } from "@/lib/catalog";
import { useSavedPlants } from "@/lib/useSavedPlants";
export function SavePlantButton({slug,name,plants}:{slug:string;name:string;plants:Plant[]}) {
  const {saved,toggleSave}=useSavedPlants(plants);const isSaved=saved.includes(slug);
  return <button className="profile-save-button" onClick={()=>toggleSave(slug)}><Bookmark size={16} fill={isSaved?"currentColor":"none"}/>{isSaved?"Saved to my shelf":"Save "+name+" to my shelf"}</button>;
}
