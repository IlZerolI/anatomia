import type { Structure } from '@/types/anatomy'
import { STANDARD_REFS } from './refs'

/** Coiled small-bowel loop, generated as a helix of points. */
const smallBowelLoop = (): [number, number, number][] =>
  Array.from({ length: 26 }, (_, i) => {
    const t = i / 25
    const angle = t * Math.PI * 4.4
    return [Math.cos(angle) * 0.045 * (1 - t * 0.35), 0.1 - t * 0.085, 0.03 + Math.sin(angle) * 0.03]
  })

export const DIGESTIVE: Structure[] = [
  {
    id: 'oral-cavity',
    name: 'Oral cavity',
    latin: 'Cavitas oris',
    category: 'cavity',
    system: 'digestive',
    region: 'head',
    view: 'body',
    location: 'Below the nasal cavity and in front of the oropharynx, bounded by the lips and cheeks and floored by the tongue.',
    functions: [
      'Receives food and begins mechanical breakdown by chewing',
      'Initiates starch digestion through salivary amylase',
      'Forms the bolus for swallowing and contributes to speech',
    ],
    description:
      'The oral cavity is divided into the vestibule, between lips and teeth, and the oral cavity proper behind them. Its roof is the hard and soft palate and its floor is formed by the tongue and mylohyoid. Three pairs of salivary glands open into it: parotid, submandibular and sublingual, and the teeth are organised into incisors, canines, premolars and molars.',
    attributes: [
      { label: 'Boundaries', value: 'Lips and cheeks, hard and soft palate, tongue, floor of mouth' },
      { label: 'Contents', value: 'Tongue, teeth, salivary gland ducts, palatine tonsils' },
      { label: 'Nerve supply', value: 'Trigeminal, facial, glossopharyngeal and hypoglossal nerves, with taste from the chorda tympani and glossopharyngeal' },
    ],
    facts: [
      'The mouth is lined by stratified squamous epithelium, keratinised only on the gums and hard palate where friction is greatest.',
      'The submandibular duct opens beside the frenulum of the tongue, while the parotid duct opens opposite the upper second molar.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'pharynx', kind: 'projects-to' },
      { id: 'esophagus', kind: 'projects-to' },
      { id: 'mandible', kind: 'adjacent' },
      { id: 'skull', kind: 'adjacent' },
    ],
    parts: [{ shape: { kind: 'ellipsoid', radii: [0.036, 0.02, 0.03] }, position: [0, 0.607, 0.058] }],
  },
  {
    id: 'esophagus',
    name: 'Oesophagus',
    latin: 'Oesophagus',
    scientificName: 'Esophagus',
    category: 'organ',
    system: 'digestive',
    region: 'thorax',
    view: 'body',
    location: 'From the pharynx at C6, through the posterior mediastinum and the oesophageal hiatus at T10, to the stomach.',
    functions: ['Conducts the bolus from the pharynx to the stomach', 'Prevents reflux through the lower oesophageal sphincter'],
    description:
      'The oesophagus is a muscular tube about 25 cm long, with skeletal muscle in its upper third, mixed muscle in the middle and smooth muscle below. It is narrowed at three points: the cricopharyngeal narrowing, the aortic arch and the left main bronchus, and the diaphragmatic hiatus. Its mucosa is stratified squamous in humans, suited to abrasion rather than absorption.',
    attributes: [
      { label: 'Length', value: 'About 25 cm from the cricoid to the cardia' },
      { label: 'Constrictions', value: 'At the cricopharyngeus, at the aortic arch and left bronchus, and at the hiatus' },
      { label: 'Sphincters', value: 'Upper oesophageal sphincter (cricopharyngeus) and lower oesophageal sphincter at the hiatus' },
      { label: 'Nerve supply', value: 'Vagal and sympathetic fibres through the oesophageal plexus, with myenteric and submucosal plexuses' },
    ],
    facts: [
      'The three anatomical constrictions are the sites where a swallowed foreign body or an impacted food bolus is most likely to lodge.',
      'Barrett oesophagus is a metaplastic change from squamous to columnar epithelium after chronic acid reflux.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'pharynx', kind: 'adjacent' },
      { id: 'stomach', kind: 'projects-to' },
      { id: 'trachea', kind: 'adjacent' },
      { id: 'diaphragm', kind: 'adjacent' },
      { id: 'liver', kind: 'adjacent' },
      { id: 'vagus-nerve', kind: 'innervates' },
    ],
    parts: [
      { shape: { kind: 'tube', radius: 0.009, points: [[0, 0.55, 0.008], [0, 0.47, -0.006], [0, 0.39, -0.012], [0.002, 0.31, -0.006], [0.012, 0.24, 0.004], [0.02, 0.21, 0.012]] } },
    ],
  },
  {
    id: 'stomach',
    name: 'Stomach',
    latin: 'Gaster',
    scientificName: 'Ventriculus',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    view: 'body',
    location: 'In the left upper abdomen, between the oesophagus and the duodenum, under the left dome of the diaphragm.',
    functions: [
      'Stores food and releases it in controlled amounts into the duodenum',
      'Breaks down protein with hydrochloric acid and pepsinogen',
      'Secretes intrinsic factor for vitamin B12 absorption',
    ],
    description:
      'The stomach has a cardia at the oesophageal junction, a fundus above it, a body, an antrum and a pylorus. Its wall has an oblique third muscle layer and rugae that flatten when it distends, and its epithelium is simple columnar with gastric pits. The pyloric sphincter, about 1.5 cm thick, controls gastric emptying, while the greater omentum hangs from the greater curvature.',
    attributes: [
      { label: 'Parts', value: 'Cardia, fundus, body, antrum, pylorus' },
      { label: 'Curvatures', value: 'Greater curvature (gastrosplenic and greater omentum); lesser curvature (lesser omentum, hepatogastric ligament)' },
      { label: 'Cells', value: 'Parietal cells (acid, intrinsic factor), chief cells (pepsinogen), enteroendocrine G cells (gastrin), mucous cells' },
      { label: 'Nerve supply', value: 'Vagal parasympathetic fibres increase secretion and motility; sympathetic fibres reduce motility' },
      { label: 'Blood supply', value: 'Left and right gastric, short gastric, left and right gastro-omental arteries' },
    ],
    facts: [
      'Resting gastric pH is 1.5–3.5, and the mucosa is protected by a bicarbonate-rich mucus layer and tight junctions.',
      'The stomach absorbs very little; water, alcohol and some drugs are its main exceptions.',
    ],
    terminology: [
      { term: 'Rugae', meaning: 'Folds of gastric mucosa and submucosa that allow distension.' },
      { term: 'Pylorus', meaning: 'The distal gastric outlet with its sphincter.' },
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'esophagus', kind: 'adjacent' },
      { id: 'small-intestine', kind: 'projects-to' },
      { id: 'liver', kind: 'adjacent' },
      { id: 'pancreas', kind: 'adjacent' },
      { id: 'diaphragm', kind: 'adjacent' },
      { id: 'vagus-nerve', kind: 'innervates' },
    ],
    parts: [
      { shape: { kind: 'tube', radius: 0.028, points: [[0.02, 0.215, 0.01], [0.045, 0.2, -0.004], [0.055, 0.17, 0.012], [0.04, 0.14, 0.03], [0.012, 0.128, 0.04]] } },
      { shape: { kind: 'ellipsoid', radii: [0.032, 0.026, 0.026] }, position: [0.04, 0.19, 0.004] },
    ],
  },
  {
    id: 'small-intestine',
    name: 'Small intestine',
    latin: 'Intestinum tenue',
    scientificName: 'Duodenum, jejunum and ileum',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    view: 'body',
    location: 'Coiled in the central abdomen, from the pylorus to the ileocaecal junction in the right lower quadrant.',
    functions: [
      'Completes chemical digestion of carbohydrate, protein and fat',
      'Absorbs most nutrients, water and electrolytes',
      'Houses gut-associated lymphoid tissue and the enteric nervous system',
    ],
    description:
      'The small intestine is about 6 m long and is divided into duodenum, jejunum and ileum. Its mucosa bears plicae circulares and villi that expand the absorptive surface to roughly 30 m², with crypts of Lieberkühn between them. The duodenum is retroperitoneal and receives bile and pancreatic juice at the major duodenal papilla; the jejunum and ileum hang on the mesentery.',
    attributes: [
      { label: 'Length', value: 'About 6 m: duodenum 25 cm, jejunum 2.5 m, ileum 3.5 m' },
      { label: 'Surface', value: 'Plicae circulares, villi and microvilli give an absorptive area of 30–40 m²' },
      { label: 'Nerve supply', value: 'Vagal and sympathetic fibres via the coeliac and superior mesenteric plexuses' },
      { label: 'Blood supply', value: 'Superior mesenteric artery branches, with the duodenum also supplied by the gastroduodenal artery' },
    ],
    facts: [
      'The duodenum is the main site of iron and calcium absorption, while the ileum is the only site of vitamin B12 absorption.',
      'Villi shorten and flatten in coeliac disease, which reduces absorptive area and produces malabsorption.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'stomach', kind: 'adjacent' },
      { id: 'large-intestine', kind: 'projects-to' },
      { id: 'pancreas', kind: 'adjacent' },
      { id: 'liver', kind: 'adjacent' },
      { id: 'gallbladder', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'tube', radius: 0.014, points: smallBowelLoop() } },
      { shape: { kind: 'tube', radius: 0.013, points: [[0.012, 0.128, 0.04], [0.02, 0.115, 0.02], [-0.01, 0.105, 0.005], [-0.04, 0.1, 0.01], [-0.055, 0.09, 0.02]] } },
    ],
  },
  {
    id: 'large-intestine',
    name: 'Large intestine',
    latin: 'Intestinum crassum',
    scientificName: 'Colon, rectum and anal canal',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    view: 'body',
    location: 'Frames the small intestine on three sides, from the right lower quadrant to the rectum in the pelvis.',
    functions: [
      'Absorbs water and electrolytes and compacts faeces',
      'Houses the colonic microbiome and absorbs short-chain fatty acids',
      'Stores faecal matter until defecation',
    ],
    description:
      'The large intestine is about 1.5 m long and includes the caecum, appendix, ascending, transverse, descending and sigmoid colon, rectum and anal canal. Its wall has taeniae coli, haustra and omental appendices, and its mucosa is flat with abundant goblet cells. Its calibre is widest at the caecum and narrows distally, and the anal canal ends at the anorectal junction.',
    attributes: [
      { label: 'Parts', value: 'Caecum, appendix, ascending, transverse, descending and sigmoid colon, rectum, anal canal' },
      { label: 'Features', value: 'Taeniae coli, haustra, omental appendices, semilunar folds' },
      { label: 'Blood supply', value: 'Superior and inferior mesenteric arteries; the watershed is the splenic flexure (Griffiths point)' },
      { label: 'Nerve supply', value: 'Vagus to the right two-thirds, pelvic splanchnic nerves to the left third and rectum' },
    ],
    facts: [
      'The splenic flexure is a watershed between superior and inferior mesenteric supply and is vulnerable to ischaemia.',
      'The appendix is a blind-ended diverticulum of the caecum whose position varies widely; its inflammation is the commonest abdominal emergency.',
    ],
    terminology: [
      { term: 'Haustra', meaning: 'Sacculations of the colon produced by the taeniae coli.' },
      { term: 'Taeniae coli', meaning: 'Three bands of longitudinal muscle on the colon.' },
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'small-intestine', kind: 'adjacent' },
      { id: 'liver', kind: 'adjacent' },
      { id: 'bladder', kind: 'adjacent' },
      { id: 'pelvis', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'tube', radius: 0.019, points: [[-0.085, 0.02, 0.03], [-0.095, 0.07, 0.028], [-0.09, 0.12, 0.02], [-0.06, 0.14, 0.01]] } },
      { shape: { kind: 'tube', radius: 0.018, points: [[-0.06, 0.14, 0.01], [0.0, 0.145, 0.03], [0.05, 0.14, 0.02], [0.093, 0.13, 0.01]] } },
      { shape: { kind: 'tube', radius: 0.017, points: [[0.093, 0.13, 0.01], [0.1, 0.08, 0.02], [0.095, 0.03, 0.03], [0.07, -0.005, 0.035]] } },
      { shape: { kind: 'tube', radius: 0.018, points: [[0.07, -0.005, 0.035], [0.02, -0.03, 0.04], [0.0, -0.06, 0.02], [0.0, -0.08, 0.0]] } },
      { shape: { kind: 'tube', radius: 0.012, points: [[-0.085, 0.02, 0.03], [-0.09, 0.0, 0.03], [-0.07, -0.02, 0.03]] } },
    ],
  },
  {
    id: 'liver',
    name: 'Liver',
    latin: 'Hepar',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    view: 'body',
    location: 'In the right upper quadrant, under the right dome of the diaphragm, crossing the midline into the left upper quadrant.',
    functions: [
      'Processes absorbed nutrients and synthesises plasma proteins and clotting factors',
      'Detoxifies drugs, ammonia and bilirubin, and stores glycogen, iron and vitamins',
      'Produces bile for fat digestion and emulsification',
      'Contains Kupffer cells that clear gut-derived bacteria from portal blood',
    ],
    description:
      'The liver weighs 1.2–1.5 kg and is the largest internal organ. It has a diaphragmatic and a visceral surface, with a right lobe, a left lobe, and the caudate and quadrate lobes divided by the porta hepatis. It receives about 75% of its blood from the portal vein and 25% from the hepatic artery, and its functional units are the Couinaud segments I–VIII.',
    attributes: [
      { label: 'Lobes', value: 'Right, left, caudate and quadrate lobes; functionally divided into eight Couinaud segments' },
      { label: 'Porta hepatis', value: 'Portal vein posteriorly, hepatic artery to the left, bile ducts anteriorly, with lymphatics and nerves' },
      { label: 'Ligaments', value: 'Falciform ligament, ligamentum teres, ligamentum venosum, triangular and coronary ligaments' },
      { label: 'Blood supply', value: 'Hepatic artery proper (25% of flow, 50% of oxygen) and portal vein (75% of flow)' },
    ],
    facts: [
      'The liver has the remarkable ability to regenerate after resection, restoring its mass over weeks.',
      'In cirrhosis, portal hypertension develops because the fibrous architecture obstructs sinusoidal flow, which leads to varices and ascites.',
    ],
    terminology: [
      { term: 'Porta hepatis', meaning: 'The transverse fissure on the visceral surface transmitting the portal triad.' },
      { term: 'Couinaud segments', meaning: 'Eight functionally independent segments based on portal and hepatic venous anatomy.' },
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'gallbladder', kind: 'adjacent' },
      { id: 'stomach', kind: 'adjacent' },
      { id: 'pancreas', kind: 'adjacent' },
      { id: 'small-intestine', kind: 'adjacent' },
      { id: 'diaphragm', kind: 'adjacent' },
      { id: 'inferior-vena-cava', kind: 'adjacent' },
      { id: 'vagus-nerve', kind: 'innervates' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.078, 0.048, 0.052] }, position: [-0.055, 0.185, 0.018], rotation: [0, 0, -0.16] },
      { shape: { kind: 'ellipsoid', radii: [0.045, 0.03, 0.036] }, position: [0.03, 0.192, 0.03], rotation: [0, 0, -0.24] },
      { shape: { kind: 'ellipsoid', radii: [0.022, 0.028, 0.022] }, position: [-0.032, 0.172, -0.008] },
    ],
  },
  {
    id: 'gallbladder',
    name: 'Gallbladder',
    latin: 'Vesica biliaris',
    scientificName: 'Cholecyst',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    view: 'body',
    location: 'On the visceral surface of the liver, in the right upper quadrant, between the right and quadrate lobes.',
    functions: ['Stores and concentrates bile between meals', 'Contracts after a fatty meal to deliver bile into the duodenum'],
    description:
      'The gallbladder is a pear-shaped sac 7–10 cm long, with a fundus, body and neck, and an infundibulum. Its mucosa absorbs water and electrolytes to concentrate bile up to tenfold, and its muscularis contracts under cholecystokinin. The cystic duct joins the common hepatic duct to form the common bile duct, which opens at the major duodenal papilla.',
    attributes: [
      { label: 'Parts', value: 'Fundus, body, neck (infundibulum)' },
      { label: 'Ducts', value: 'Cystic duct → common bile duct → major duodenal papilla; spiral valves of Heister' },
      { label: 'Blood supply', value: 'Cystic artery, usually from the right hepatic artery' },
      { label: 'Nerve supply', value: 'Parasympathetic fibres from the vagus; sympathetic fibres from the coeliac plexus; sensory fibres referred to the right shoulder tip' },
    ],
    facts: [
      'Gallstones are commonest in the fifth decade and are more frequent in women and in people who lose weight quickly.',
      'The fundus projects at the tip of the ninth right costal cartilage and can be palpated where it touches the anterior abdominal wall.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'liver', kind: 'adjacent' },
      { id: 'small-intestine', kind: 'projects-to' },
      { id: 'pancreas', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.016, 0.024, 0.014] }, position: [-0.028, 0.155, 0.038], rotation: [0.2, 0, 0.3] },
      { shape: { kind: 'tube', radius: 0.003, points: [[-0.026, 0.14, 0.038], [-0.016, 0.12, 0.03], [-0.004, 0.105, 0.02]] } },
    ],
  },
  {
    id: 'pancreas',
    name: 'Pancreas',
    latin: 'Pancreas',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    view: 'body',
    location: 'Retroperitoneal, across the posterior abdominal wall behind the stomach, from the duodenum to the spleen.',
    functions: [
      'Secretes pancreatic juice with enzymes and bicarbonate into the duodenum',
      'Secretes insulin, glucagon and other hormones from its islets into the portal circulation',
    ],
    description:
      'The pancreas is 15–20 cm long and has a head, uncinate process, neck, body and tail. Its exocrine acini deliver juice through the main pancreatic duct, which joins the common bile duct at the major papilla, and the accessory duct opens at the minor papilla. Roughly 1% of its volume is endocrine tissue in the islets of Langerhans, of which the insulin-secreting beta cells are most numerous.',
    attributes: [
      { label: 'Parts', value: 'Head, uncinate process, neck, body, tail' },
      { label: 'Ducts', value: 'Main pancreatic duct (of Wirsung) and accessory duct (of Santorini)' },
      { label: 'Blood supply', value: 'Splenic artery branches; superior and inferior pancreaticoduodenal arteries' },
      { label: 'Nerve supply', value: 'Vagal and sympathetic fibres via the coeliac and superior mesenteric plexuses' },
    ],
    facts: [
      'The uncinate process passes behind the superior mesenteric vein, so tumours of the head can obstruct both bile duct and duodenum.',
      'Islets are about 1% of pancreatic mass but receive a disproportionate share of blood flow.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'small-intestine', kind: 'adjacent' },
      { id: 'stomach', kind: 'adjacent' },
      { id: 'liver', kind: 'adjacent' },
      { id: 'gallbladder', kind: 'adjacent' },
      { id: 'pancreatic-islets', kind: 'contains' },
    ],
    parts: [
      { shape: { kind: 'tube', radius: 0.011, points: [[-0.055, 0.14, -0.006], [-0.03, 0.145, -0.002], [0.0, 0.15, 0.0], [0.04, 0.16, 0.0], [0.07, 0.17, -0.004]] } },
      { shape: { kind: 'ellipsoid', radii: [0.02, 0.024, 0.016] }, position: [-0.05, 0.13, -0.004] },
    ],
  },
  {
    id: 'duodenum',
    name: 'Duodenum',
    latin: 'Duodenum',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    parentId: 'small-intestine',
    view: 'body',
    location: 'First part of the small intestine, C-shaped, wrapping around the head of the pancreas from the pylorus to the jejunum.',
    functions: [
      'Receives chyme from the stomach and mixes it with bile and pancreatic juice',
      'Begins chemical digestion of fats, proteins and carbohydrates',
      'Absorbs iron, calcium and some vitamins',
    ],
    description:
      'The duodenum is about 25–30 cm long and has four parts: superior, descending, horizontal and ascending. The descending part receives the common bile duct and the main pancreatic duct at the major duodenal papilla. Its mucosa has Brunner’s glands that secrete alkaline mucus to protect against acidic chyme.',
    attributes: [
      { label: 'Parts', value: 'Superior, descending, horizontal and ascending parts' },
      { label: 'Openings', value: 'Major duodenal papilla (bile and pancreatic ducts), minor duodenal papilla' },
      { label: 'Blood supply', value: 'Gastroduodenal and superior and inferior pancreaticoduodenal arteries' },
    ],
    facts: [
      'The duodenum is the shortest and widest part of the small intestine.',
      'Most duodenal ulcers occur in the first part, often due to Helicobacter pylori or NSAIDs.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'stomach', kind: 'adjacent' },
      { id: 'pancreas', kind: 'adjacent' },
      { id: 'gallbladder', kind: 'adjacent' },
      { id: 'jejunum', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'tube', radius: 0.011, points: [[0.04, 0.17, -0.004], [0.03, 0.155, -0.006], [0.02, 0.14, -0.008], [0.015, 0.135, -0.009]] } },
    ],
  },
  {
    id: 'jejunum',
    name: 'Jejunum',
    latin: 'Jejunum',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    parentId: 'small-intestine',
    view: 'body',
    location: 'Middle part of the small intestine, between the duodenum and the ileum, suspended by the mesentery.',
    functions: [
      'Absorbs most nutrients, including sugars, amino acids and fatty acids',
      'Continues chemical digestion with brush-border enzymes',
    ],
    description:
      'The jejunum is about 2.5 m long, occupying the upper and left part of the abdominal cavity. Its plicae circulares are prominent and its villi are long, giving a large absorptive surface. It receives arterial blood from the jejunal branches of the superior mesenteric artery.',
    attributes: [
      { label: 'Length', value: 'About 2.5 metres' },
      { label: 'Features', value: 'Plicae circulares, long villi, jejunal arteries and veins' },
      { label: 'Blood supply', value: 'Jejunal branches of the superior mesenteric artery' },
    ],
    facts: [
      'The jejunum is usually empty after death, which is why it was named from the Latin jejunus, meaning empty or fasting.',
      'Its villi and microvilli increase the absorptive surface area by about 600-fold.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'duodenum', kind: 'adjacent' },
      { id: 'ileum', kind: 'adjacent' },
      { id: 'pancreas', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'ileum',
    name: 'Ileum',
    latin: 'Ileum',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    parentId: 'small-intestine',
    view: 'body',
    location: 'Final part of the small intestine, between the jejunum and the large intestine at the ileocaecal valve.',
    functions: [
      'Absorbs vitamin B12, bile salts and remaining nutrients',
      'Transfers residue to the large intestine through the ileocaecal valve',
    ],
    description:
      'The ileum is about 3–4 m long, occupying the lower and right part of the abdominal cavity and the pelvis. Its plicae circulares are less prominent than the jejunum’s and it has more fat in its mesentery. The terminal ileum ends at the ileocaecal valve, which prevents backflow from the caecum.',
    attributes: [
      { label: 'Length', value: 'About 3–4 metres' },
      { label: 'Valve', value: 'Ileocaecal valve at the junction with the caecum' },
      { label: 'Blood supply', value: 'Ileal branches of the superior mesenteric artery' },
    ],
    facts: [
      'The terminal ileum is the main site of vitamin B12 and bile salt absorption.',
      'Crohn’s disease commonly affects the terminal ileum.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'jejunum', kind: 'adjacent' },
      { id: 'large-intestine', kind: 'projects-to' },
      { id: 'appendix', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'appendix',
    name: 'Appendix',
    latin: 'Appendix vermiformis',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    parentId: 'large-intestine',
    view: 'body',
    location: 'A blind-ended tube attached to the caecum, usually in the right lower quadrant of the abdomen.',
    functions: [
      'May act as a reservoir for beneficial gut bacteria',
      'Contains lymphoid tissue involved in immune surveillance',
    ],
    description:
      'The vermiform appendix is a narrow, blind-ended tube about 5–10 cm long, attached to the posteromedial wall of the caecum. Its base is at the caecal pole and its tip is variable in position (retrocaecal, pelvic or subcaecal). Its lumen is narrow and easily obstructed, leading to appendicitis.',
    attributes: [
      { label: 'Length', value: 'About 5–10 centimetres' },
      { label: 'Position', value: 'Usually retrocaecal, but may be pelvic, subcaecal or preileal' },
      { label: 'Blood supply', value: 'Appendicular artery, a branch of the ileocolic artery' },
    ],
    facts: [
      'Appendicitis is one of the most common causes of acute abdominal pain requiring surgery.',
      'McBurney’s point, one-third of the way from the ASIS to the umbilicus, is the classic site of maximal tenderness.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'large-intestine', kind: 'part-of' },
      { id: 'ileum', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'tube', radius: 0.004, points: [[-0.06, 0.02, 0.02], [-0.065, 0.0, 0.02], [-0.07, -0.01, 0.02]] } },
    ],
  },
  {
    id: 'rectum',
    name: 'Rectum',
    latin: 'Rectum',
    category: 'organ',
    system: 'digestive',
    region: 'pelvis',
    parentId: 'large-intestine',
    view: 'body',
    location: 'The final straight part of the large intestine, in the pelvis, ending at the anal canal.',
    functions: [
      'Stores faeces before defaecation',
      'Senses rectal distension and signals the urge to defaecate',
    ],
    description:
      'The rectum is about 12–15 cm long and has three lateral flexures: the superior, middle and inferior rectal valves (of Houston). It is peritoneal in its upper third and retroperitoneal below. The rectum is anterior to the sacrum and coccyx and relates to the bladder and prostate in males or the uterus and vagina in females.',
    attributes: [
      { label: 'Length', value: 'About 12–15 centimetres' },
      { label: 'Flexures', value: 'Superior, middle and inferior rectal valves of Houston' },
      { label: 'Blood supply', value: 'Superior, middle and inferior rectal arteries' },
    ],
    facts: [
      'The rectal ampulla is the distensible part that stores faeces.',
      'Haemorrhoids are swollen vascular cushions in the anal canal and lower rectum.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'large-intestine', kind: 'part-of' },
      { id: 'anal-canal', kind: 'projects-to' },
      { id: 'bladder', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'tube', radius: 0.015, points: [[-0.02, 0.05, -0.02], [-0.02, 0.02, -0.02], [-0.02, -0.01, -0.02]] } },
    ],
  },
  {
    id: 'anal-canal',
    name: 'Anal canal',
    latin: 'Canalis analis',
    category: 'organ',
    system: 'digestive',
    region: 'pelvis',
    parentId: 'rectum',
    view: 'body',
    location: 'The terminal part of the large intestine, from the rectum to the anus, in the perineum.',
    functions: [
      'Controls defaecation through the internal and external anal sphincters',
      'Distinguishes flatus from faeces through the anal cushions',
    ],
    description:
      'The anal canal is about 2.5–4 cm long, extending from the anorectal junction to the anus. Its upper half is lined by columnar epithelium and its lower half by stratified squamous epithelium, with the pectinate (dentate) line marking the transition. The internal sphincter is smooth muscle (involuntary) and the external sphincter is skeletal muscle (voluntary).',
    attributes: [
      { label: 'Length', value: 'About 2.5–4 centimetres' },
      { label: 'Landmark', value: 'Pectinate (dentate) line at the embryological proctodeum junction' },
      { label: 'Sphincters', value: 'Internal anal sphincter (smooth muscle) and external anal sphincter (skeletal muscle)' },
    ],
    facts: [
      'The upper half is supplied by visceral nerves and is insensitive to pain; the lower half is sensitive to pain.',
      'Anal fissures commonly occur posteriorly in the midline, where the anal canal is least supported.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'rectum', kind: 'part-of' },
    ],
    parts: [],
  },
  {
    id: 'parotid-gland',
    name: 'Parotid gland',
    latin: 'Glandula parotidea',
    category: 'gland',
    system: 'digestive',
    region: 'head',
    view: 'body',
    location: 'In front of and below the ear, overlying the masseter and extending behind the ramus of the mandible.',
    functions: [
      'Secretes serous saliva containing amylase to begin starch digestion',
      'Empties through the parotid (Stensen’s) duct into the oral cavity',
    ],
    description:
      'The parotid is the largest salivary gland, lying in the retromandibular fossa. The facial nerve passes through its substance, dividing it into superficial and deep parts. Stensen’s duct runs forward over the masseter, turns inward at its anterior border and pierces the buccinator to open opposite the upper second molar.',
    attributes: [
      { label: 'Duct', value: 'Parotid duct (Stensen’s duct) opens beside the upper second molar' },
      { label: 'Relations', value: 'Facial nerve, retromandibular vein and external carotid artery pass through it' },
      { label: 'Secretion', value: 'Serous saliva rich in amylase' },
    ],
    facts: [
      'Mumps is inflammation of the parotid glands, usually from the mumps virus.',
      'The parotid duct can be palpated and rolled against the buccinator muscle.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'oral-cavity', kind: 'projects-to' },
      { id: 'mandible', kind: 'adjacent' },
      { id: 'vagus-nerve', kind: 'adjacent' },
    ],
    parts: [
      // The parotid is a wedge, not a ball. Its main lobe is thin from side to
      // side and deep front to back, moulded into the retromandibular fossa
      // behind the ramus; it is widest at the base by the ear and tapers to a
      // rounded lower pole over the angle of the jaw.
      {
        shape: {
          kind: 'sweep',
          points: [
            [0.056, 0.653, -0.005],
            [0.059, 0.639, 0.004],
            [0.06, 0.623, 0.011],
            [0.057, 0.607, 0.014],
            [0.055, 0.597, 0.007],
          ],
          radii: [0.009, 0.016],
          radiiEnd: [0.006, 0.009],
          profile: [0.9, 1, 0.95, 0.8, 0.55],
          flat: 2.2,
          segments: 26,
          radialSegments: 18,
        },
        mirror: true,
      },
      // The superficial part is the tongue of gland that spreads forward over
      // the masseter: a broad, flat sheet rather than another lobe, ending at
      // the anterior border of the muscle.
      {
        shape: {
          kind: 'sweep',
          points: [
            [0.053, 0.638, 0.014],
            [0.051, 0.633, 0.022],
            [0.049, 0.628, 0.03],
            [0.046, 0.624, 0.036],
          ],
          radii: [0.011, 0.006],
          radiiEnd: [0.006, 0.004],
          profile: [1, 0.95, 0.8, 0.5],
          segments: 20,
          radialSegments: 16,
        },
        mirror: true,
      },
    ],
  },
  {
    id: 'submandibular-gland',
    name: 'Submandibular gland',
    latin: 'Glandula submandibularis',
    category: 'gland',
    system: 'digestive',
    region: 'head',
    view: 'body',
    location: 'Beneath the body of the mandible, in the submandibular triangle of the neck.',
    functions: [
      'Secretes mixed serous and mucous saliva',
      'Empties through Wharton’s duct into the floor of the mouth',
    ],
    description:
      'The submandibular gland is the second-largest salivary gland, wrapping around the posterior border of the mylohyoid. Wharton’s duct (the submandibular duct) runs forward above the mylohyoid and opens at the sublingual caruncle beside the frenulum of the tongue. It is prone to sialolithiasis (salivary stones) because its duct is long and tortuous and its saliva is more mucous.',
    attributes: [
      { label: 'Duct', value: 'Wharton’s duct (submandibular duct) beside the lingual frenulum' },
      { label: 'Secretion', value: 'Mixed serous and mucous saliva' },
      { label: 'Blood supply', value: 'Facial and lingual arteries' },
    ],
    facts: [
      'The submandibular duct opens at the sublingual caruncle, beside the frenulum of the tongue.',
      'Salivary stones form most often in the submandibular gland because its duct is long and its saliva is more viscous.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'oral-cavity', kind: 'projects-to' },
      { id: 'mandible', kind: 'adjacent' },
    ],
    parts: [
      // The superficial part is an elongated, flattened gland folded under the
      // body of the mandible: longest front to back, deep above and tapering as
      // it meets the sublingual region in front.
      {
        shape: {
          kind: 'sweep',
          points: [
            [0.051, 0.576, 0.012],
            [0.047, 0.574, 0.026],
            [0.04, 0.572, 0.038],
            [0.031, 0.571, 0.046],
            [0.026, 0.574, 0.05],
          ],
          radii: [0.012, 0.008],
          radiiEnd: [0.006, 0.005],
          profile: [0.65, 1, 1, 0.9, 0.55],
          flat: 2.4,
          segments: 26,
          radialSegments: 18,
        },
        mirror: true,
      },
      // The deep part hooks around the posterior free border of mylohyoid and
      // lies above it against the floor of the mouth.
      {
        shape: {
          kind: 'sweep',
          points: [
            [0.048, 0.579, 0.014],
            [0.043, 0.583, 0.024],
            [0.037, 0.583, 0.032],
          ],
          radii: [0.007, 0.0045],
          radiiEnd: [0.0045, 0.003],
          profile: [0.9, 1, 0.65],
          flat: 2.2,
          segments: 16,
          radialSegments: 14,
        },
        mirror: true,
      },
    ],
  },
  {
    id: 'sublingual-gland',
    name: 'Sublingual gland',
    latin: 'Glandula sublingualis',
    category: 'gland',
    system: 'digestive',
    region: 'head',
    view: 'body',
    location: 'In the floor of the mouth, beneath the mucous membrane of the anterior part, beside the tongue.',
    functions: [
      'Secretes mainly mucous saliva to lubricate the mouth',
      'Empties through multiple small ducts (of Rivinus) into the floor of the mouth',
    ],
    description:
      'The sublingual gland is the smallest of the major salivary glands, lying in the sublingual fold above the mylohyoid. It has multiple small ducts (ducts of Rivinus) and sometimes a larger Bartholin’s duct that joins Wharton’s duct. Its secretion is predominantly mucous.',
    attributes: [
      { label: 'Ducts', value: 'Multiple ducts of Rivinus; occasionally Bartholin’s duct' },
      { label: 'Secretion', value: 'Predominantly mucous saliva' },
      { label: 'Size', value: 'Smallest of the three major salivary glands' },
    ],
    facts: [
      'Sublingual glands can be felt as soft nodules beneath the floor of the mouth.',
      'Ranula is a mucous cyst arising from a blocked sublingual gland duct.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'oral-cavity', kind: 'projects-to' },
      { id: 'mandible', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.008, 0.014, 0.018] }, position: [0.016, 0.595, 0.05], rotation: [0, 0.05, 0] },
      { shape: { kind: 'ellipsoid', radii: [0.008, 0.014, 0.018] }, position: [-0.016, 0.595, 0.05], rotation: [0, -0.05, 0] },
    ],
  },
  {
    id: 'tongue',
    name: 'Tongue',
    latin: 'Lingua',
    category: 'organ',
    system: 'digestive',
    region: 'head',
    view: 'body',
    location: 'In the floor of the mouth, attached to the mandible and hyoid bone, forming the floor of the oral cavity.',
    functions: [
      'Manipulates food during chewing and swallowing',
      'Contains taste buds for gustatory sensation',
      'Assists in speech articulation',
    ],
    description:
      'The tongue is a muscular organ divided into an oral part (anterior two-thirds) and a pharyngeal part (posterior third), separated by the terminal sulcus. It consists of intrinsic and extrinsic skeletal muscles. Its upper surface is covered by papillae bearing taste buds, and the lingual tonsil lies in the posterior part.',
    attributes: [
      { label: 'Parts', value: 'Apex, body, root, tip, dorsum, inferior surface' },
      { label: 'Muscles', value: 'Intrinsic: superior/inferior longitudinal, transverse, vertical. Extrinsic: genioglossus, hyoglossus, styloglossus, palatoglossus' },
      { label: 'Nerve supply', value: 'Lingual nerve (sensation), chorda tympani (taste anterior), glossopharyngeal (taste/posterior), hypoglossal (motor)' },
    ],
    facts: [
      'The tongue is the only muscle attached at one end only.',
      'Taste buds are replaced every 10–14 days.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'oral-cavity', kind: 'adjacent' },
      { id: 'mandible', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.022, 0.03, 0.045] }, position: [0, 0.595, 0.05] },
    ],
  },
  {
    id: 'spleen',
    name: 'Spleen',
    latin: 'Splen',
    category: 'organ',
    system: 'digestive',
    region: 'abdomen',
    view: 'body',
    location: 'In the left upper quadrant of the abdomen, posterior and lateral to the stomach, under the rib cage.',
    functions: [
      'Filters blood and removes old or damaged red blood cells',
      'Stores platelets and white blood cells',
      'Supports immune responses to blood-borne pathogens',
    ],
    description:
      'The spleen is the largest lymphoid organ, lying in the left hypochondrium between ribs 9 and 11. It has a tough capsule with trabeculae extending into the parenchyma, divided into white pulp (lymphoid tissue around central arteries) and red pulp (sinusoids for blood filtration). It is not essential for survival but important for immune defence.',
    attributes: [
      { label: 'Size', value: 'About 11 × 7 × 4 cm and 150 g in adults' },
      { label: 'Parts', value: 'White pulp (lymphoid) and red pulp (blood filtration)' },
      { label: 'Blood supply', value: 'Splenic artery from the coeliac trunk; splenic vein to the portal vein' },
    ],
    facts: [
      'The spleen can enlarge (splenomegaly) in infections such as mononucleosis and malaria.',
      'Asplenia increases risk of overwhelming post-splenectomy infection from encapsulated bacteria.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'stomach', kind: 'adjacent' },
      { id: 'pancreas', kind: 'adjacent' },
      { id: 'rib-cage', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.018, 0.024, 0.014] }, position: [0.095, 0.395, -0.01], rotation: [0, 0.1, 0] },
    ],
  },
  {
    id: 'palatine-tonsils',
    name: 'Palatine tonsils',
    latin: 'Tonsillae palatinae',
    category: 'organ',
    system: 'digestive',
    region: 'head',
    view: 'body',
    location: 'On either side of the oropharynx, between the palatoglossal and palatopharyngeal arches.',
    functions: [
      'Part of Waldeyer’s ring, sampling antigens entering through the mouth and nose',
      'Produces immune responses against inhaled and ingested pathogens',
    ],
    description:
      'The palatine tonsils are oval masses of lymphoid tissue in the lateral walls of the oropharynx. Each tonsil has a cryptic surface with 10–20 crypts that increase surface area for antigen sampling. They are covered by stratified squamous epithelium and contain B-cell follicles and T-cell areas.',
    attributes: [
      { label: 'Position', value: 'Between the palatoglossal arch (anteriorly) and palatopharyngeal arch (posteriorly)' },
      { label: 'Surface', value: 'Crypts lined by stratified squamous epithelium over lymphoid follicles' },
      { label: 'Blood supply', value: 'Tonsillar branch of the facial artery' },
    ],
    facts: [
      'Tonsillitis is inflammation of the tonsils, common in children.',
      'Tonsillectomy is one of the most common childhood surgical procedures.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'pharynx', kind: 'adjacent' },
      { id: 'oral-cavity', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.008, 0.012, 0.015] }, position: [0.028, 0.605, 0.048] },
      { shape: { kind: 'ellipsoid', radii: [0.008, 0.012, 0.015] }, position: [-0.028, 0.605, 0.048] },
    ],
  },
]
