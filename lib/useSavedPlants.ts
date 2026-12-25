"use client";
import { useCallback, useEffect, useState } from "react";
import type { Plant } from "@/lib/catalog";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
const KEY="maomao-saved";
function readLocal():string[]{try{const value=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(value)?value.filter((item):item is string=>typeof item==="string"):[];}catch{return [];}}
export function useSavedPlants(plants:Plant[]){
  const [saved,setSaved]=useState<string[]>([]);
  useEffect(()=>{
    let live=true;const supabase=createSupabaseBrowserClient();
    const sync=async()=>{
      let list=readLocal();
      if(supabase){
        try{
          const {data:{user}}=await supabase.auth.getUser();
          if(user){
            const localIds=plants.filter(item=>list.includes(item.slug)&&item.dbId).map(item=>({user_id:user.id,taxon_id:item.dbId!}));
            if(localIds.length)await supabase.from("saved_taxa").upsert(localIds,{onConflict:"user_id,taxon_id",ignoreDuplicates:true});
            const {data}=await supabase.from("saved_taxa").select("taxon_id").eq("user_id",user.id);
            const remoteSlugs=plants.filter(item=>item.dbId&&data?.some(row=>row.taxon_id===item.dbId)).map(item=>item.slug);
            list=[...new Set([...list,...remoteSlugs])];localStorage.setItem(KEY,JSON.stringify(list));
          }
        }catch{/* local shelf remains available if cloud sync is offline */}
      }
      if(live)setSaved(list);
    };
    void sync();
    const onChange=()=>void sync();
    window.addEventListener("storage",onChange);window.addEventListener("maomao:saved",onChange);
    const subscription=supabase?.auth.onAuthStateChange(()=>void sync()).data.subscription;
    return()=>{live=false;window.removeEventListener("storage",onChange);window.removeEventListener("maomao:saved",onChange);subscription?.unsubscribe();};
  },[plants]);
  const toggleSave=useCallback((slug:string)=>{
    const current=readLocal();const removing=current.includes(slug);const next=removing?current.filter(item=>item!==slug):[...current,slug];
    localStorage.setItem(KEY,JSON.stringify(next));setSaved(next);window.dispatchEvent(new Event("maomao:saved"));
    const plant=plants.find(item=>item.slug===slug);const supabase=createSupabaseBrowserClient();
    if(plant?.dbId&&supabase){void (async()=>{try{const {data:{user}}=await supabase.auth.getUser();if(!user)return;if(removing)await supabase.from("saved_taxa").delete().eq("user_id",user.id).eq("taxon_id",plant.dbId!);else await supabase.from("saved_taxa").upsert({user_id:user.id,taxon_id:plant.dbId},{onConflict:"user_id,taxon_id"});}catch{/* local shelf remains available if cloud sync is offline */}})();}
  },[plants]);
  return {saved,toggleSave};
}
