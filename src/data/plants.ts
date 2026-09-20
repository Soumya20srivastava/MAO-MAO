import type { Plant } from "@/types/plant";

/**
 * Mock seed data — 20 hand-curated plants.
 * Sources: NIH/NCCIH, PubMed, Kew POWO, USDA.
 * Swapped for live Supabase queries in Stage 4.
 */
export const PLANTS: Plant[] = [
  {
    id: "1",
    slug: "ginger",
    scientific_name: "Zingiber officinale",
    common_name: "Ginger",
    family: "Zingiberaceae",
    genus: "Zingiber",
    description:
      "A flowering plant whose rhizome is widely used as a spice and in traditional medicine. Native to maritime Southeast Asia, ginger has been cultivated for millennia across Asia, West Africa, and the Caribbean.",
    image_url: null,
    habitat: "Tropical and subtropical regions; cultivated worldwide in moist, well-drained soils.",
    tags: ["digestive", "anti-inflammatory", "culinary"],
    parts: [
      { id: "1-1", part_name: "Rhizome (root)", description: "The primary medicinal and culinary part; contains gingerols and shogaols." },
      { id: "1-2", part_name: "Leaf", description: "Used occasionally in cooking; less potent than the rhizome." },
    ],
    uses: [
      { id: "1-u1", category: "Digestive", description: "Traditionally used to relieve nausea, vomiting, and indigestion.", evidence_level: "established_evidence" },
      { id: "1-u2", category: "Anti-inflammatory", description: "Used in traditional medicine to reduce inflammation and joint pain.", evidence_level: "preliminary_evidence" },
      { id: "1-u3", category: "Culinary", description: "Widely used as a spice in cooking and beverages globally.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "1-s1", warning: "High doses may cause heartburn or digestive discomfort.", interaction: "May interact with blood-thinning medications (e.g., warfarin). Consult a physician.", contraindication: "Use with caution before surgery due to potential antiplatelet effects." },
    ],
    properties: [
      { id: "1-p1", property: "Anti-nausea", description: "Clinical trials support its use for pregnancy-related nausea and chemotherapy-induced nausea.", evidence_level: "established_evidence" },
      { id: "1-p2", property: "Antioxidant", description: "Gingerols exhibit antioxidant activity in laboratory studies.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "1-src1", source_name: "NIH NCCIH — Ginger", source_url: "https://www.nccih.nih.gov/health/ginger", source_type: "database", publication_date: "2020-01-01" },
      { id: "1-src2", source_name: "Kew POWO — Zingiber officinale", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:796925-1", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "2",
    slug: "turmeric",
    scientific_name: "Curcuma longa",
    common_name: "Turmeric",
    family: "Zingiberaceae",
    genus: "Curcuma",
    description:
      "A rhizomatous herbaceous perennial plant native to the Indian subcontinent. The bright yellow-orange rhizome is a staple of South Asian cuisine and Ayurvedic medicine, containing the active compound curcumin.",
    image_url: null,
    habitat: "Tropical South Asia; requires well-drained, loamy soil and high rainfall.",
    tags: ["anti-inflammatory", "culinary", "antioxidant"],
    parts: [
      { id: "2-1", part_name: "Rhizome", description: "Contains curcuminoids, especially curcumin — the primary bioactive compound." },
    ],
    uses: [
      { id: "2-u1", category: "Anti-inflammatory", description: "Used for centuries in Ayurvedic and Chinese medicine to treat inflammatory conditions.", evidence_level: "preliminary_evidence" },
      { id: "2-u2", category: "Culinary", description: "Core ingredient in curry powders and South Asian cooking.", evidence_level: "traditional_use" },
      { id: "2-u3", category: "Digestive", description: "Traditionally used to support digestion and liver function.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "2-s1", warning: "High-dose supplements may cause gastrointestinal upset.", interaction: "May interact with blood-thinning drugs. Avoid large doses with anticoagulants.", contraindication: "Avoid therapeutic doses during pregnancy without medical advice." },
    ],
    properties: [
      { id: "2-p1", property: "Anti-inflammatory (curcumin)", description: "Curcumin inhibits NF-κB inflammatory pathway in vitro; human bioavailability is low without piperine.", evidence_level: "preliminary_evidence" },
      { id: "2-p2", property: "Antioxidant", description: "Curcuminoids demonstrate antioxidant activity in laboratory models.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "2-src1", source_name: "NIH NCCIH — Turmeric", source_url: "https://www.nccih.nih.gov/health/turmeric", source_type: "database", publication_date: "2021-01-01" },
      { id: "2-src2", source_name: "Kew POWO — Curcuma longa", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:796457-1", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "3",
    slug: "peppermint",
    scientific_name: "Mentha × piperita",
    common_name: "Peppermint",
    family: "Lamiaceae",
    genus: "Mentha",
    description:
      "A hybrid mint — a cross between watermint and spearmint. Native to Europe and the Middle East, it is now cultivated worldwide. The essential oil, rich in menthol, is used in medicine, cosmetics, and food.",
    image_url: null,
    habitat: "Moist habitats across temperate regions; widely cultivated.",
    tags: ["digestive", "calming", "aromatic"],
    parts: [
      { id: "3-1", part_name: "Leaf", description: "Used fresh, dried, or as essential oil. Contains menthol, menthone, and menthyl acetate." },
      { id: "3-2", part_name: "Essential oil", description: "Concentrated oil extracted from leaves and flowering tops." },
    ],
    uses: [
      { id: "3-u1", category: "Digestive", description: "Enteric-coated peppermint oil capsules are studied for irritable bowel syndrome (IBS) symptom relief.", evidence_level: "established_evidence" },
      { id: "3-u2", category: "Headache relief", description: "Topical peppermint oil applied to the forehead studied for tension headache relief.", evidence_level: "preliminary_evidence" },
      { id: "3-u3", category: "Aromatic / culinary", description: "Widely used in teas, confectionery, dental products, and cosmetics.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "3-s1", warning: "Peppermint oil should not be applied to the face of infants or young children — can cause breathing problems.", interaction: "May interact with cyclosporine and some medications metabolised by CYP3A4.", contraindication: "Avoid in people with GERD (gastroesophageal reflux disease) as it may worsen symptoms." },
    ],
    properties: [
      { id: "3-p1", property: "Antispasmodic", description: "Menthol relaxes smooth muscle of the GI tract, supporting its use in IBS.", evidence_level: "established_evidence" },
      { id: "3-p2", property: "Cooling / analgesic (topical)", description: "Menthol activates cold-sensitive receptors (TRPM8), producing a cooling sensation.", evidence_level: "established_evidence" },
    ],
    sources: [
      { id: "3-src1", source_name: "NIH NCCIH — Peppermint Oil", source_url: "https://www.nccih.nih.gov/health/peppermint-oil", source_type: "database", publication_date: "2020-01-01" },
      { id: "3-src2", source_name: "Kew POWO — Mentha × piperita", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:315144-2", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "4",
    slug: "chamomile",
    scientific_name: "Matricaria chamomilla",
    common_name: "Chamomile",
    family: "Asteraceae",
    genus: "Matricaria",
    description:
      "An annual herb native to southern and eastern Europe. The daisy-like flowers are used to make herbal infusions — one of the most widely consumed herbal teas in the world, valued for calming and digestive properties.",
    image_url: null,
    habitat: "Open fields, roadsides, and disturbed ground across Europe and western Asia.",
    tags: ["calming", "digestive", "sleep"],
    parts: [
      { id: "4-1", part_name: "Flower head", description: "Primary medicinal part; contains apigenin, bisabolol, and chamazulene (from essential oil)." },
    ],
    uses: [
      { id: "4-u1", category: "Calming / anxiolytic", description: "Traditionally used to reduce anxiety and promote relaxation.", evidence_level: "preliminary_evidence" },
      { id: "4-u2", category: "Sleep aid", description: "Used for centuries as a mild sleep promoter; some clinical evidence supports modest benefit.", evidence_level: "preliminary_evidence" },
      { id: "4-u3", category: "Digestive", description: "Used for stomach cramps, gas, and indigestion in traditional herbal medicine.", evidence_level: "traditional_use" },
      { id: "4-u4", category: "Anti-inflammatory (topical)", description: "Applied topically for skin irritation, wounds, and eczema.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "4-s1", warning: "Rare allergic reactions in people sensitive to plants in the Asteraceae family (ragweed, chrysanthemums).", interaction: "May enhance effects of sedatives and blood-thinning medications.", contraindication: "Avoid large medicinal doses during pregnancy." },
    ],
    properties: [
      { id: "4-p1", property: "Anxiolytic", description: "Apigenin binds to GABA-A receptors in animal models; limited human RCT data.", evidence_level: "preliminary_evidence" },
      { id: "4-p2", property: "Anti-inflammatory", description: "Bisabolol and chamazulene demonstrate anti-inflammatory activity in vitro.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "4-src1", source_name: "NIH NCCIH — Chamomile", source_url: "https://www.nccih.nih.gov/health/chamomile", source_type: "database", publication_date: "2020-01-01" },
      { id: "4-src2", source_name: "Kew POWO — Matricaria chamomilla", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:241497-2", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "5",
    slug: "lavender",
    scientific_name: "Lavandula angustifolia",
    common_name: "Lavender",
    family: "Lamiaceae",
    genus: "Lavandula",
    description:
      "An aromatic shrub native to the Mediterranean region. Prized for its fragrant purple flowers and essential oil, lavender is used in aromatherapy, perfumery, and traditional medicine for calming and skin applications.",
    image_url: null,
    habitat: "Rocky, well-drained soils in the Mediterranean; widely cultivated in temperate gardens.",
    tags: ["calming", "aromatic", "sleep", "topical"],
    parts: [
      { id: "5-1", part_name: "Flower", description: "Used fresh, dried, or distilled into essential oil. Contains linalool and linalyl acetate." },
      { id: "5-2", part_name: "Essential oil", description: "Distilled from flowering tops; principal aromatherapy preparation." },
    ],
    uses: [
      { id: "5-u1", category: "Anxiety / calming", description: "Oral lavender oil preparation (Silexan) has been studied in clinical trials for generalised anxiety.", evidence_level: "preliminary_evidence" },
      { id: "5-u2", category: "Sleep", description: "Aromatherapy inhalation traditionally used to promote sleep; evidence modest.", evidence_level: "traditional_use" },
      { id: "5-u3", category: "Topical antiseptic", description: "Applied topically for minor burns, insect bites, and skin irritations.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "5-s1", warning: "Essential oil is toxic if ingested in large quantities.", interaction: "May enhance sedative effects of CNS depressants.", contraindication: "Avoid undiluted essential oil on broken skin. Not for young children internally." },
    ],
    properties: [
      { id: "5-p1", property: "Anxiolytic", description: "Linalool may modulate GABA-A receptors; Silexan RCTs show modest anxiolytic effects.", evidence_level: "preliminary_evidence" },
      { id: "5-p2", property: "Antimicrobial (topical)", description: "Essential oil shows antimicrobial activity in laboratory studies.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "5-src1", source_name: "NIH NCCIH — Lavender", source_url: "https://www.nccih.nih.gov/health/lavender", source_type: "database", publication_date: "2020-01-01" },
      { id: "5-src2", source_name: "Kew POWO — Lavandula angustifolia", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:456879-1", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "6",
    slug: "aloe-vera",
    scientific_name: "Aloe vera",
    common_name: "Aloe Vera",
    family: "Asphodelaceae",
    genus: "Aloe",
    description:
      "A succulent plant species native to the Arabian Peninsula. Grown worldwide for cosmetic, medicinal, and agricultural uses, aloe vera is best known for the gel contained within its thick leaves.",
    image_url: null,
    habitat: "Arid and semi-arid tropical regions; widely cultivated as a houseplant.",
    tags: ["topical", "digestive", "skin"],
    parts: [
      { id: "6-1", part_name: "Leaf gel", description: "Clear, mucilaginous gel from inner leaf; primary medicinal preparation." },
      { id: "6-2", part_name: "Latex (yellow sap)", description: "Bitter yellow exudate from just under the leaf skin; contains aloin — a potent laxative." },
    ],
    uses: [
      { id: "6-u1", category: "Topical wound/burn care", description: "Applied to minor burns, sunburn, and skin irritations. Some RCT evidence for burn healing.", evidence_level: "preliminary_evidence" },
      { id: "6-u2", category: "Laxative (latex)", description: "Aloe latex is a stimulant laxative; generally considered too harsh for regular use.", evidence_level: "established_evidence" },
      { id: "6-u3", category: "Skin moisturiser", description: "Widely used in cosmetics for moisturising properties.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "6-s1", warning: "Aloe latex is a strong laxative and can cause electrolyte imbalances with prolonged use. Avoid internally.", interaction: "Aloe latex may interact with diuretics and cardiac glycosides.", contraindication: "Avoid internal aloe latex during pregnancy; avoid in people with kidney disease." },
    ],
    properties: [
      { id: "6-p1", property: "Wound-healing (topical)", description: "Acemannan polysaccharide may promote fibroblast activity in vitro.", evidence_level: "preliminary_evidence" },
      { id: "6-p2", property: "Anti-inflammatory (topical)", description: "Gel reduces erythema in some clinical studies of UV-induced skin inflammation.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "6-src1", source_name: "NIH NCCIH — Aloe Vera", source_url: "https://www.nccih.nih.gov/health/aloe-vera", source_type: "database", publication_date: "2020-01-01" },
      { id: "6-src2", source_name: "Kew POWO — Aloe vera", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:85208-1", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "7",
    slug: "holy-basil",
    scientific_name: "Ocimum tenuiflorum",
    common_name: "Holy Basil (Tulsi)",
    family: "Lamiaceae",
    genus: "Ocimum",
    description:
      "An aromatic shrub in the basil family, native to the Indian subcontinent. Sacred in Hinduism and central to Ayurvedic medicine, where it is classified as an adaptogen — used to support resilience to stress.",
    image_url: null,
    habitat: "Tropical and subtropical regions of Asia; widely cultivated in India and Southeast Asia.",
    tags: ["adaptogen", "calming", "aromatic", "immune"],
    parts: [
      { id: "7-1", part_name: "Leaf", description: "Most commonly used part; consumed as tea or supplement. Contains eugenol, rosmarinic acid, and ursolic acid." },
      { id: "7-2", part_name: "Seed", description: "Used in traditional preparations; high in mucilage." },
    ],
    uses: [
      { id: "7-u1", category: "Adaptogen / stress", description: "Used in Ayurveda to support the body's response to psychological and physical stress.", evidence_level: "preliminary_evidence" },
      { id: "7-u2", category: "Immune support", description: "Traditional use for respiratory infections, fever, and general immunity.", evidence_level: "traditional_use" },
      { id: "7-u3", category: "Anti-inflammatory", description: "Used to reduce inflammation in joints and the respiratory tract.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "7-s1", warning: "May slow blood clotting — caution before surgery.", interaction: "May potentiate anticoagulant and antidiabetic medications.", contraindication: "Avoid in pregnancy (traditional use as emmenagogue)." },
    ],
    properties: [
      { id: "7-p1", property: "Adaptogenic", description: "Preliminary human studies suggest reduced cortisol and anxiety measures with standardised extracts.", evidence_level: "preliminary_evidence" },
      { id: "7-p2", property: "Antimicrobial", description: "Eugenol shows antimicrobial activity in laboratory studies.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "7-src1", source_name: "USDA Plants Database — Ocimum tenuiflorum", source_url: "https://plants.usda.gov/home/plantProfile?symbol=OCTE", source_type: "database", publication_date: null },
      { id: "7-src2", source_name: "Kew POWO — Ocimum tenuiflorum", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:446866-1", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "8",
    slug: "fennel",
    scientific_name: "Foeniculum vulgare",
    common_name: "Fennel",
    family: "Apiaceae",
    genus: "Foeniculum",
    description:
      "A flowering plant in the carrot family, native to the Mediterranean. All parts are edible — the feathery leaves, seeds, and bulb are used in cooking; the seeds and essential oil are used medicinally for digestive complaints.",
    image_url: null,
    habitat: "Rocky and dry soils, roadsides, and riverbanks in Mediterranean climates.",
    tags: ["digestive", "culinary", "aromatic"],
    parts: [
      { id: "8-1", part_name: "Seed (fruit)", description: "Primary medicinal use. Contains trans-anethole, fenchone, and estragole." },
      { id: "8-2", part_name: "Bulb", description: "Edible vegetable; used in cooking." },
      { id: "8-3", part_name: "Leaf", description: "Used as a culinary herb." },
    ],
    uses: [
      { id: "8-u1", category: "Digestive", description: "Traditionally used to relieve bloating, flatulence, and infantile colic.", evidence_level: "traditional_use" },
      { id: "8-u2", category: "Antispasmodic", description: "Fennel seed tea used for GI spasm and cramps.", evidence_level: "traditional_use" },
      { id: "8-u3", category: "Culinary", description: "Integral to Mediterranean and South Asian cuisines.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "8-s1", warning: "Essential oil is not safe for internal use, especially in young children.", interaction: "May interact with ciprofloxacin and some anticoagulants.", contraindication: "Avoid therapeutic doses of fennel seed or oil during pregnancy." },
    ],
    properties: [
      { id: "8-p1", property: "Antispasmodic", description: "Trans-anethole relaxes smooth muscle in animal and in vitro studies.", evidence_level: "preliminary_evidence" },
      { id: "8-p2", property: "Carminative", description: "Traditionally well-established for relieving intestinal gas.", evidence_level: "traditional_use" },
    ],
    sources: [
      { id: "8-src1", source_name: "Kew POWO — Foeniculum vulgare", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:840879-1", source_type: "database", publication_date: null },
      { id: "8-src2", source_name: "USDA Plants Database — Foeniculum vulgare", source_url: "https://plants.usda.gov/home/plantProfile?symbol=FOVU", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "9",
    slug: "cinnamon",
    scientific_name: "Cinnamomum verum",
    common_name: "Cinnamon",
    family: "Lauraceae",
    genus: "Cinnamomum",
    description:
      "A small evergreen tree native to Sri Lanka. The dried inner bark — cinnamon — is one of the world's oldest spices, traded for thousands of years. Ceylon cinnamon (C. verum) is considered 'true' cinnamon, distinct from cassia.",
    image_url: null,
    habitat: "Tropical forests of Sri Lanka; cultivated in tropical regions worldwide.",
    tags: ["culinary", "anti-inflammatory", "metabolic"],
    parts: [
      { id: "9-1", part_name: "Bark", description: "Primary culinary and medicinal part; contains cinnamaldehyde, cinnamic acid, and coumarin (low in C. verum)." },
    ],
    uses: [
      { id: "9-u1", category: "Blood sugar management", description: "Some studies suggest cinnamon may modestly improve insulin sensitivity.", evidence_level: "preliminary_evidence" },
      { id: "9-u2", category: "Culinary", description: "Widely used as a spice in sweet and savoury dishes globally.", evidence_level: "traditional_use" },
      { id: "9-u3", category: "Anti-inflammatory", description: "Used in traditional medicine for joint pain and inflammatory conditions.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "9-s1", warning: "Cassia cinnamon contains high coumarin — toxic to the liver in large doses. Prefer Ceylon cinnamon for supplementation.", interaction: "May potentiate blood-sugar-lowering medications.", contraindication: "Avoid high doses during pregnancy." },
    ],
    properties: [
      { id: "9-p1", property: "Insulin sensitising", description: "Cinnamaldehyde may improve insulin receptor signalling in vitro; human trial results are mixed.", evidence_level: "preliminary_evidence" },
      { id: "9-p2", property: "Antimicrobial", description: "Cinnamaldehyde demonstrates broad antimicrobial activity in laboratory studies.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "9-src1", source_name: "NIH NCCIH — Cinnamon", source_url: "https://www.nccih.nih.gov/health/cinnamon", source_type: "database", publication_date: "2020-01-01" },
      { id: "9-src2", source_name: "Kew POWO — Cinnamomum verum", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:463752-1", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "10",
    slug: "clove",
    scientific_name: "Syzygium aromaticum",
    common_name: "Clove",
    family: "Myrtaceae",
    genus: "Syzygium",
    description:
      "An aromatic tree native to the Maluku Islands (Spice Islands) of Indonesia. Cloves — the dried flower buds — are among the most traded spices in history and contain the powerful antiseptic compound eugenol.",
    image_url: null,
    habitat: "Tropical coastal regions; native to Indonesia, cultivated in Zanzibar, Madagascar, and Sri Lanka.",
    tags: ["analgesic", "antimicrobial", "culinary", "dental"],
    parts: [
      { id: "10-1", part_name: "Flower bud (dried)", description: "Primary culinary and medicinal part; very high eugenol content." },
      { id: "10-2", part_name: "Essential oil", description: "Distilled from buds, stems, or leaves; used topically and in dentistry." },
    ],
    uses: [
      { id: "10-u1", category: "Dental pain relief", description: "Eugenol is used in dentistry as a topical analgesic and antiseptic.", evidence_level: "established_evidence" },
      { id: "10-u2", category: "Antimicrobial", description: "Used traditionally to treat infections; eugenol has broad antimicrobial activity.", evidence_level: "preliminary_evidence" },
      { id: "10-u3", category: "Culinary", description: "Integral to spice blends in South Asian, Middle Eastern, and European cuisines.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "10-s1", warning: "Undiluted clove essential oil can cause irritation and chemical burns to skin and mucous membranes.", interaction: "Eugenol may interact with anticoagulants.", contraindication: "Avoid clove oil internally or on children's gums without dental guidance." },
    ],
    properties: [
      { id: "10-p1", property: "Analgesic (topical)", description: "Eugenol blocks voltage-gated sodium channels, producing local anaesthetic effect.", evidence_level: "established_evidence" },
      { id: "10-p2", property: "Antioxidant", description: "Clove has among the highest ORAC (antioxidant) values of common spices.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "10-src1", source_name: "Kew POWO — Syzygium aromaticum", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:601421-1", source_type: "database", publication_date: null },
      { id: "10-src2", source_name: "USDA Plants Database — Syzygium aromaticum", source_url: "https://plants.usda.gov/home/plantProfile?symbol=SYAR2", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "11",
    slug: "rosemary",
    scientific_name: "Salvia rosmarinus",
    common_name: "Rosemary",
    family: "Lamiaceae",
    genus: "Salvia",
    description:
      "An aromatic evergreen shrub native to the Mediterranean. Formerly classified as Rosmarinus officinalis, it is used as a culinary herb and in traditional medicine for memory, circulation, and hair growth.",
    image_url: null,
    habitat: "Rocky, well-drained limestone soils in Mediterranean climates.",
    tags: ["cognitive", "aromatic", "culinary", "circulatory"],
    parts: [
      { id: "11-1", part_name: "Leaf", description: "Primary medicinal and culinary use. Contains rosmarinic acid, carnosic acid, and 1,8-cineole." },
    ],
    uses: [
      { id: "11-u1", category: "Cognitive / memory", description: "Aromatherapy and traditional use for supporting memory and concentration.", evidence_level: "preliminary_evidence" },
      { id: "11-u2", category: "Scalp / hair", description: "Rosemary oil is studied for androgenetic alopecia; one small trial compared it to minoxidil.", evidence_level: "preliminary_evidence" },
      { id: "11-u3", category: "Culinary", description: "Widely used in Mediterranean cooking.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "11-s1", warning: "Large medicinal doses may cause seizures in susceptible individuals.", interaction: "May interact with anticoagulants, ACE inhibitors, and lithium.", contraindication: "Avoid therapeutic doses during pregnancy." },
    ],
    properties: [
      { id: "11-p1", property: "Antioxidant", description: "Rosmarinic acid and carnosic acid are potent antioxidants in vitro.", evidence_level: "preliminary_evidence" },
      { id: "11-p2", property: "Hair growth stimulation", description: "Rosemary oil may inhibit 5-alpha reductase in vitro; limited human data.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "11-src1", source_name: "Kew POWO — Salvia rosmarinus", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77107973-1", source_type: "database", publication_date: null },
      { id: "11-src2", source_name: "USDA Plants Database — Rosmarinus officinalis", source_url: "https://plants.usda.gov/home/plantProfile?symbol=ROOF2", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "12",
    slug: "sage",
    scientific_name: "Salvia officinalis",
    common_name: "Sage",
    family: "Lamiaceae",
    genus: "Salvia",
    description:
      "A perennial subshrub native to the Mediterranean. One of the most important culinary herbs in European cooking, sage also has a long history of medicinal use for oral health, hot flushes, and cognitive support.",
    image_url: null,
    habitat: "Rocky Mediterranean hillsides; widely cultivated in temperate gardens.",
    tags: ["culinary", "cognitive", "oral health", "women's health"],
    parts: [
      { id: "12-1", part_name: "Leaf", description: "Used fresh, dried, or as extract. Contains thujone, rosmarinic acid, and salvianolic acids." },
    ],
    uses: [
      { id: "12-u1", category: "Oral health", description: "Traditional gargle for sore throats; European Commission approves topical use for mild oral inflammation.", evidence_level: "established_evidence" },
      { id: "12-u2", category: "Menopause / hot flushes", description: "Studied for reducing hot flush frequency in menopausal women.", evidence_level: "preliminary_evidence" },
      { id: "12-u3", category: "Cognitive", description: "Traditionally associated with memory; small studies show modest cognitive effects.", evidence_level: "preliminary_evidence" },
    ],
    safety: [
      { id: "12-s1", warning: "Sage essential oil contains thujone — neurotoxic in high doses. Avoid prolonged high-dose supplements.", interaction: "May interact with anticonvulsant and sedative medications.", contraindication: "Avoid medicinal doses during pregnancy and breastfeeding." },
    ],
    properties: [
      { id: "12-p1", property: "Antimicrobial / antiseptic (oral)", description: "Rosmarinic acid and salvianolic acids inhibit oral pathogens in vitro.", evidence_level: "preliminary_evidence" },
      { id: "12-p2", property: "Cholinesterase inhibition", description: "Extracts inhibit acetylcholinesterase in vitro — proposed mechanism for cognitive effects.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "12-src1", source_name: "NIH NCCIH — Sage", source_url: "https://www.nccih.nih.gov/health/sage", source_type: "database", publication_date: "2020-01-01" },
      { id: "12-src2", source_name: "Kew POWO — Salvia officinalis", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:456088-1", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "13",
    slug: "thyme",
    scientific_name: "Thymus vulgaris",
    common_name: "Thyme",
    family: "Lamiaceae",
    genus: "Thymus",
    description:
      "A small aromatic shrub native to southern Europe. Used for millennia as a culinary herb and medicine, thyme is particularly associated with respiratory health. Its essential oil contains the potent antiseptic thymol.",
    image_url: null,
    habitat: "Dry, rocky Mediterranean hillsides and scrubland.",
    tags: ["respiratory", "antimicrobial", "culinary", "aromatic"],
    parts: [
      { id: "13-1", part_name: "Aerial parts (leaf + stem)", description: "Used fresh or dried. Contains thymol, carvacrol, and rosmarinic acid." },
      { id: "13-2", part_name: "Essential oil", description: "High thymol content; used in antiseptic preparations and mouthwashes." },
    ],
    uses: [
      { id: "13-u1", category: "Respiratory", description: "European Commission approves thyme for symptomatic relief of coughs and upper respiratory catarrh.", evidence_level: "established_evidence" },
      { id: "13-u2", category: "Antimicrobial", description: "Used traditionally to treat infections; thymol is a component of commercial antiseptic mouthwashes.", evidence_level: "established_evidence" },
      { id: "13-u3", category: "Culinary", description: "Core herb in European cooking — especially French, Italian, and Mediterranean cuisines.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "13-s1", warning: "Thyme essential oil is irritating to mucous membranes if used undiluted.", interaction: "May interact with anticoagulants and oestrogen-based medications.", contraindication: "Avoid therapeutic doses during pregnancy." },
    ],
    properties: [
      { id: "13-p1", property: "Expectorant / antitussive", description: "Thyme extract reduces cough frequency in clinical studies of acute bronchitis.", evidence_level: "established_evidence" },
      { id: "13-p2", property: "Antimicrobial", description: "Thymol and carvacrol show broad-spectrum antimicrobial activity in vitro.", evidence_level: "established_evidence" },
    ],
    sources: [
      { id: "13-src1", source_name: "Kew POWO — Thymus vulgaris", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:457909-1", source_type: "database", publication_date: null },
      { id: "13-src2", source_name: "European Medicines Agency — Thymus vulgaris monograph", source_url: "https://www.ema.europa.eu/en/medicines/herbal/thymi-herba", source_type: "review", publication_date: "2016-01-01" },
    ],
  },
  {
    id: "14",
    slug: "lemongrass",
    scientific_name: "Cymbopogon citratus",
    common_name: "Lemongrass",
    family: "Poaceae",
    genus: "Cymbopogon",
    description:
      "A tropical grass native to South and Southeast Asia, widely cultivated for its lemony fragrance and flavour. Used extensively in Asian cuisine and traditional medicine for digestive and antimicrobial applications.",
    image_url: null,
    habitat: "Tropical and subtropical regions; cultivated worldwide in warm climates.",
    tags: ["culinary", "aromatic", "digestive", "antimicrobial"],
    parts: [
      { id: "14-1", part_name: "Stalk (lower portion)", description: "Primary culinary use; contains citral (geranial + neral)." },
      { id: "14-2", part_name: "Essential oil", description: "Extracted from leaves and stalks; used in aromatherapy and cosmetics." },
    ],
    uses: [
      { id: "14-u1", category: "Culinary", description: "Key ingredient in Thai, Vietnamese, and Indonesian cuisines.", evidence_level: "traditional_use" },
      { id: "14-u2", category: "Digestive", description: "Traditionally used as a tea to relieve stomach cramps, bloating, and nausea.", evidence_level: "traditional_use" },
      { id: "14-u3", category: "Antimicrobial (topical)", description: "Essential oil used traditionally to treat skin infections and repel insects.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "14-s1", warning: "Essential oil may cause skin sensitisation — dilute before topical use.", interaction: "High doses may interact with antihypertensive medications.", contraindication: "Avoid therapeutic doses during pregnancy." },
    ],
    properties: [
      { id: "14-p1", property: "Antimicrobial", description: "Citral shows antimicrobial activity against fungi and bacteria in vitro.", evidence_level: "preliminary_evidence" },
      { id: "14-p2", property: "Anxiolytic (aromatherapy)", description: "Inhalation studies suggest modest relaxation effects.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "14-src1", source_name: "Kew POWO — Cymbopogon citratus", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:420286-1", source_type: "database", publication_date: null },
      { id: "14-src2", source_name: "USDA Plants Database — Cymbopogon citratus", source_url: "https://plants.usda.gov/home/plantProfile?symbol=CYCI2", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "15",
    slug: "calendula",
    scientific_name: "Calendula officinalis",
    common_name: "Calendula",
    family: "Asteraceae",
    genus: "Calendula",
    description:
      "A flowering plant in the daisy family, native to the Mediterranean and Macaronesia. The vivid orange and yellow flowers have been used in traditional medicine for centuries — primarily for skin conditions and wound healing.",
    image_url: null,
    habitat: "Roadsides, gardens, and disturbed ground in temperate regions.",
    tags: ["topical", "skin", "anti-inflammatory", "wound healing"],
    parts: [
      { id: "15-1", part_name: "Flower head", description: "Primary medicinal use; contains flavonoids (quercetin, isorhamnetin), triterpene saponins, and carotenoids." },
    ],
    uses: [
      { id: "15-u1", category: "Wound healing / skin", description: "Topical preparations used for minor wounds, burns, rashes, and dermatitis.", evidence_level: "preliminary_evidence" },
      { id: "15-u2", category: "Anti-inflammatory (topical)", description: "Cream formulations used for radiation dermatitis and eczema in clinical settings.", evidence_level: "preliminary_evidence" },
      { id: "15-u3", category: "Traditional oral use", description: "Infusions used historically for gastric ulcers and menstrual cramping.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "15-s1", warning: "Rare allergic contact dermatitis in people sensitive to Asteraceae plants.", interaction: "May enhance sedative effects. Theoretical interaction with anticoagulants.", contraindication: "Avoid during pregnancy — historically used as an emmenagogue." },
    ],
    properties: [
      { id: "15-p1", property: "Vulnerary (wound healing)", description: "Flavonoids and saponins promote fibroblast proliferation in in vitro models.", evidence_level: "preliminary_evidence" },
      { id: "15-p2", property: "Anti-inflammatory", description: "Reduces cytokine markers in cell culture models.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "15-src1", source_name: "Kew POWO — Calendula officinalis", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:241415-2", source_type: "database", publication_date: null },
      { id: "15-src2", source_name: "European Medicines Agency — Calendula monograph", source_url: "https://www.ema.europa.eu/en/medicines/herbal/calendulae-flos", source_type: "review", publication_date: "2011-01-01" },
    ],
  },
  {
    id: "16",
    slug: "rose",
    scientific_name: "Rosa × damascena",
    common_name: "Damask Rose",
    family: "Rosaceae",
    genus: "Rosa",
    description:
      "A hybrid rose species cultivated primarily for the production of rose oil (attar of roses) and rose water. Originating in the Middle East, it has been central to perfumery, cuisine, and traditional medicine for over a thousand years.",
    image_url: null,
    habitat: "Cultivated in temperate and semi-arid regions; major production in Bulgaria, Turkey, and Iran.",
    tags: ["aromatic", "skin", "calming", "culinary"],
    parts: [
      { id: "16-1", part_name: "Petal", description: "Distilled to produce rose water and rose oil. Contains geraniol, nerol, and citronellol." },
      { id: "16-2", part_name: "Rose hip (fruit)", description: "High in vitamin C; used for teas and supplements." },
    ],
    uses: [
      { id: "16-u1", category: "Skin care", description: "Rose water used as a toner, astringent, and soothing agent in cosmetics.", evidence_level: "traditional_use" },
      { id: "16-u2", category: "Calming / mood", description: "Aromatherapy use for anxiety and stress; limited human evidence.", evidence_level: "preliminary_evidence" },
      { id: "16-u3", category: "Culinary", description: "Rose water used in confectionery, beverages, and perfumed dishes across Middle Eastern and South Asian cuisines.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "16-s1", warning: "Patch test essential oil before topical use — can cause sensitisation.", interaction: "No significant drug interactions documented at culinary doses.", contraindication: "Avoid concentrated rose oil in pregnancy without guidance." },
    ],
    properties: [
      { id: "16-p1", property: "Astringent (topical)", description: "Tannins in rose preparations have mild astringent and pore-tightening effects.", evidence_level: "traditional_use" },
      { id: "16-p2", property: "Antioxidant (rose hip)", description: "Rose hips are very high in vitamin C and flavonoids.", evidence_level: "established_evidence" },
    ],
    sources: [
      { id: "16-src1", source_name: "Kew POWO — Rosa × damascena", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:727140-1", source_type: "database", publication_date: null },
      { id: "16-src2", source_name: "USDA Plants Database — Rosa damascena", source_url: "https://plants.usda.gov/home/plantProfile?symbol=RODA", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "17",
    slug: "garlic",
    scientific_name: "Allium sativum",
    common_name: "Garlic",
    family: "Amaryllidaceae",
    genus: "Allium",
    description:
      "A species of bulbous flowering plant native to Central Asia. One of the oldest cultivated plants in human history, garlic is both a staple culinary ingredient and a subject of substantial clinical research for cardiovascular and antimicrobial effects.",
    image_url: null,
    habitat: "Central Asia; cultivated worldwide in well-drained, fertile soils.",
    tags: ["cardiovascular", "antimicrobial", "culinary", "immune"],
    parts: [
      { id: "17-1", part_name: "Bulb (clove)", description: "Primary medicinal and culinary use. Contains alliin; converted to allicin when crushed." },
    ],
    uses: [
      { id: "17-u1", category: "Cardiovascular", description: "Studied for modest reduction in blood pressure and cholesterol.", evidence_level: "preliminary_evidence" },
      { id: "17-u2", category: "Antimicrobial", description: "Allicin shows broad antimicrobial activity; used traditionally to prevent and treat infections.", evidence_level: "preliminary_evidence" },
      { id: "17-u3", category: "Immune support", description: "Some evidence that regular garlic consumption reduces incidence of common cold.", evidence_level: "preliminary_evidence" },
    ],
    safety: [
      { id: "17-s1", warning: "May cause bad breath and body odour. Can cause GI upset in large doses.", interaction: "Significant interaction with anticoagulants (warfarin) — may increase bleeding risk. Interacts with saquinavir (HIV medication).", contraindication: "Caution before surgery due to antiplatelet effects." },
    ],
    properties: [
      { id: "17-p1", property: "Antihypertensive", description: "Meta-analyses show modest blood pressure reduction with garlic supplementation.", evidence_level: "preliminary_evidence" },
      { id: "17-p2", property: "Antimicrobial (allicin)", description: "Allicin is active against many bacteria and fungi in vitro; bioavailability in vivo is variable.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "17-src1", source_name: "NIH NCCIH — Garlic", source_url: "https://www.nccih.nih.gov/health/garlic", source_type: "database", publication_date: "2020-01-01" },
      { id: "17-src2", source_name: "Kew POWO — Allium sativum", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:536763-1", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "18",
    slug: "dandelion",
    scientific_name: "Taraxacum officinale",
    common_name: "Dandelion",
    family: "Asteraceae",
    genus: "Taraxacum",
    description:
      "A flowering herbaceous perennial in the daisy family, found across temperate regions worldwide. Often dismissed as a weed, dandelion is edible in its entirety and has been used in traditional medicine as a diuretic and liver tonic.",
    image_url: null,
    habitat: "Grasslands, roadsides, lawns, and disturbed habitats across the temperate Northern Hemisphere.",
    tags: ["digestive", "diuretic", "liver", "nutritive"],
    parts: [
      { id: "18-1", part_name: "Root", description: "Used dried for teas and supplements. Contains inulin (prebiotic fibre) and bitter sesquiterpene lactones." },
      { id: "18-2", part_name: "Leaf", description: "Edible; used as a salad green. Rich in vitamins A, C, K, and potassium." },
      { id: "18-3", part_name: "Flower", description: "Edible; used in wine and fritters. Contains lutein and zeaxanthin." },
    ],
    uses: [
      { id: "18-u1", category: "Diuretic", description: "Leaf preparations used traditionally as a mild diuretic — supported by one small human study.", evidence_level: "preliminary_evidence" },
      { id: "18-u2", category: "Liver / digestive tonic", description: "Root used traditionally to stimulate bile production and support liver function.", evidence_level: "traditional_use" },
      { id: "18-u3", category: "Nutritive", description: "Leaves are a nutrient-dense edible green.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "18-s1", warning: "Allergic reactions possible in people sensitive to Asteraceae plants.", interaction: "Diuretic effect may interact with antihypertensive medications and lithium.", contraindication: "Avoid if allergic to daisies, ragweed, or chrysanthemums." },
    ],
    properties: [
      { id: "18-p1", property: "Diuretic", description: "Dandelion leaf increased urine frequency and volume in a small human pilot study.", evidence_level: "preliminary_evidence" },
      { id: "18-p2", property: "Prebiotic (root inulin)", description: "Root inulin supports beneficial gut bacteria in vitro.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "18-src1", source_name: "NIH NCCIH — Dandelion", source_url: "https://www.nccih.nih.gov/health/dandelion", source_type: "database", publication_date: "2020-01-01" },
      { id: "18-src2", source_name: "Kew POWO — Taraxacum officinale", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:241972-2", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "19",
    slug: "ginseng",
    scientific_name: "Panax ginseng",
    common_name: "Asian Ginseng",
    family: "Araliaceae",
    genus: "Panax",
    description:
      "A slow-growing perennial plant native to northeast China and Korea. One of the most intensively researched and commercially traded medicinal plants in the world, used for thousands of years as an adaptogen and tonic.",
    image_url: null,
    habitat: "Shaded mountain forests in northeast China, Korea, and Siberia.",
    tags: ["adaptogen", "energy", "cognitive", "immune"],
    parts: [
      { id: "19-1", part_name: "Root", description: "Primary medicinal part; white (dried) or red (steamed) preparations. Contains ginsenosides (triterpenoid saponins)." },
    ],
    uses: [
      { id: "19-u1", category: "Adaptogen / fatigue", description: "Used to reduce fatigue and improve physical performance; multiple human trials conducted.", evidence_level: "preliminary_evidence" },
      { id: "19-u2", category: "Cognitive", description: "Some trials show modest improvements in memory and cognitive function.", evidence_level: "preliminary_evidence" },
      { id: "19-u3", category: "Immune modulation", description: "Traditionally used to strengthen immunity; evidence from several small RCTs.", evidence_level: "preliminary_evidence" },
    ],
    safety: [
      { id: "19-s1", warning: "May cause insomnia, headache, or GI upset in some individuals.", interaction: "Interacts with warfarin, MAO inhibitors, and stimulants. May lower blood glucose — caution with antidiabetics.", contraindication: "Avoid in hormone-sensitive conditions. Do not combine with caffeine-heavy supplements." },
    ],
    properties: [
      { id: "19-p1", property: "Adaptogenic", description: "Ginsenosides modulate the HPA axis and stress response in animal models.", evidence_level: "preliminary_evidence" },
      { id: "19-p2", property: "Immunomodulatory", description: "Enhances NK cell and macrophage activity in laboratory studies.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "19-src1", source_name: "NIH NCCIH — Asian Ginseng", source_url: "https://www.nccih.nih.gov/health/asian-ginseng", source_type: "database", publication_date: "2020-01-01" },
      { id: "19-src2", source_name: "Kew POWO — Panax ginseng", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:884095-1", source_type: "database", publication_date: null },
    ],
  },
  {
    id: "20",
    slug: "echinacea",
    scientific_name: "Echinacea purpurea",
    common_name: "Echinacea",
    family: "Asteraceae",
    genus: "Echinacea",
    description:
      "A group of herbaceous flowering plants in the daisy family, native to eastern North America. Widely used in traditional Native American medicine and now one of the best-selling herbal supplements globally — primarily for immune support.",
    image_url: null,
    habitat: "Open woodlands, prairies, and roadsides in eastern North America.",
    tags: ["immune", "anti-inflammatory", "respiratory"],
    parts: [
      { id: "20-1", part_name: "Aerial parts (above ground)", description: "Used in teas and fresh-pressed juice preparations." },
      { id: "20-2", part_name: "Root", description: "Used in tinctures and dry extracts; contains alkylamides and polysaccharides." },
    ],
    uses: [
      { id: "20-u1", category: "Immune support / cold prevention", description: "The most studied use — some meta-analyses show modest reduction in common cold duration and incidence.", evidence_level: "preliminary_evidence" },
      { id: "20-u2", category: "Upper respiratory infections", description: "Traditionally used at onset of cold and flu symptoms.", evidence_level: "preliminary_evidence" },
      { id: "20-u3", category: "Wound healing (topical)", description: "Traditional Native American topical use for wounds and burns.", evidence_level: "traditional_use" },
    ],
    safety: [
      { id: "20-s1", warning: "Allergic reactions possible — especially in people with Asteraceae family allergies.", interaction: "May interact with immunosuppressants (theoretical). Caution with hepatotoxic drugs.", contraindication: "Not recommended for people with autoimmune conditions (e.g., lupus, MS, RA) without medical guidance." },
    ],
    properties: [
      { id: "20-p1", property: "Immunostimulant", description: "Alkylamides and polysaccharides activate macrophages and NK cells in laboratory studies.", evidence_level: "preliminary_evidence" },
      { id: "20-p2", property: "Anti-inflammatory", description: "Inhibits cyclooxygenase and 5-lipoxygenase in vitro.", evidence_level: "preliminary_evidence" },
    ],
    sources: [
      { id: "20-src1", source_name: "NIH NCCIH — Echinacea", source_url: "https://www.nccih.nih.gov/health/echinacea", source_type: "database", publication_date: "2020-01-01" },
      { id: "20-src2", source_name: "Kew POWO — Echinacea purpurea", source_url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:241421-2", source_type: "database", publication_date: null },
    ],
  },
];

/** Slug → plant lookup map for O(1) access */
export const PLANTS_BY_SLUG = Object.fromEntries(
  PLANTS.map((p) => [p.slug, p])
);

/** All unique tags across the dataset */
export const ALL_TAGS = Array.from(
  new Set(PLANTS.flatMap((p) => p.tags))
).sort();
