-- Small, source-cited starter set. Run once after the migration.
with source_rows as (
  insert into public.sources(publisher,title,source_url,source_kind,accessed_on)
  values
    ('National Center for Complementary and Integrative Health (NCCIH)','Ginger: Usefulness and Safety','https://www.nccih.nih.gov/health/ginger','health_review',current_date),
    ('National Center for Complementary and Integrative Health (NCCIH)','Chamomile: Usefulness and Safety','https://www.nccih.nih.gov/health/chamomile','health_review',current_date),
    ('National Center for Complementary and Integrative Health (NCCIH)','Turmeric: Usefulness and Safety','https://www.nccih.nih.gov/health/turmeric','health_review',current_date)
  on conflict(source_url) do update set title=excluded.title
  returning id,source_url
), taxa_rows as (
  insert into public.taxa(slug,scientific_name,family,genus,collection,taxonomic_status)
  values
    ('ginger','Zingiber officinale','Zingiberaceae','Zingiber','Root & rhizome','unreviewed'),
    ('chamomile','Matricaria recutita','Asteraceae','Matricaria','Flowering','unreviewed'),
    ('turmeric','Curcuma longa','Zingiberaceae','Curcuma','Root & rhizome','unreviewed')
  on conflict(slug) do update set scientific_name=excluded.scientific_name,family=excluded.family,genus=excluded.genus,collection=excluded.collection,taxonomic_status='unreviewed'
  returning id,slug
)
insert into public.common_names(taxon_id,name,language_tag,region,preferred,source_id)
select taxa_rows.id,names.common_name,'en','',true,source_rows.id
from taxa_rows
join (values ('ginger','Ginger','https://www.nccih.nih.gov/health/ginger'),('chamomile','Chamomile','https://www.nccih.nih.gov/health/chamomile'),('turmeric','Turmeric','https://www.nccih.nih.gov/health/turmeric')) as names(slug,common_name,url) on names.slug=taxa_rows.slug
join source_rows on source_rows.source_url=names.url
on conflict(taxon_id,name,language_tag,region) do update set source_id=excluded.source_id,preferred=true;

insert into public.claims(taxon_id,source_id,kind,evidence,statement,reviewed_by,reviewed_at)
select t.id,s.id,c.kind,c.evidence,c.statement,'NCCIH page reviewed',current_date
from (values
  ('ginger','taxonomy','not_rated','NCCIH lists Zingiber officinale as the Latin name for ginger.'),
  ('ginger','research_finding','preliminary_evidence','NCCIH reports ginger may help with pregnancy-related nausea and vomiting; findings differ for other forms of nausea and products.'),
  ('ginger','safety','not_rated','Reported oral side effects include abdominal discomfort, heartburn, diarrhea, and mouth or throat irritation. Discuss herbal products with a health care provider if you take medicines.'),
  ('chamomile','taxonomy','not_rated','This profile follows NCCIH’s German chamomile sheet; it lists Matricaria recutita among its Latin names and distinguishes Roman from German chamomile.'),
  ('chamomile','research_finding','not_rated','NCCIH says research has not produced sufficient reliable evidence to rate chamomile’s clinical usefulness for most conditions. Some preliminary findings are described in the source.'),
  ('chamomile','safety','not_rated','NCCIH notes possible allergic reactions, including for people allergic to ragweed and related plants, and reports or theoretical medication interactions. Consult the current fact sheet for detail.'),
  ('turmeric','taxonomy','not_rated','NCCIH reviews turmeric and curcumin products under its turmeric fact sheet.'),
  ('turmeric','research_finding','not_rated','NCCIH reviews studies across different health conditions; consult its current fact sheet for the evidence quality and limits for each one.'),
  ('turmeric','safety','not_rated','NCCIH reports stomach-related side effects and liver injury reports for some formulations designed to increase bioavailability. See the source for pregnancy and breastfeeding cautions.')
) as c(slug,kind,evidence,statement)
join taxa t on t.slug=c.slug
join public.sources s on s.source_url='https://www.nccih.nih.gov/health/'||c.slug
where not exists(select 1 from public.claims existing where existing.taxon_id=t.id and existing.source_id=s.id and existing.statement=c.statement);
