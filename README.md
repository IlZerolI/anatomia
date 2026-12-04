# ANATOMIA

An interactive 3D atlas of the human body and brain, built as a desktop-first
application. The 3D anatomy is the interface: click a structure, and its record
opens — common name, Latin name, location, functions, category-specific anatomy,
relationships and references.

The application opens directly into the atlas. There is no marketing page.

![status](https://img.shields.io/badge/status-active-54c8e8) — not a medical
device and not for diagnosis. See [Limitations](#limitations) before relying on
anything here.

## Run it

```bash
bun install
bun run dev          # http://127.0.0.1:5177
```

Tests, type checking and the production build:

```bash
bun run test         # atlas integrity, search and geometry
bun run typecheck
bun run build
```

## GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and deploys the
static atlas to GitHub Pages when changes are pushed to `main`. Set the
repository's Pages source to **GitHub Actions** if it is not selected
automatically. The build adjusts asset URLs for the repository's Pages path.

GitHub Pages hosts the frontend only; it cannot run the optional FastAPI
metadata service in `backend/`. The deployment keeps the unused HRA female
source meshes in the repository but omits them from the published site.

The app also runs in a Tauri 2 desktop shell (`bun run desktop:dev`) once the Rust
toolchain and the bundle icon are in place — see [Desktop](#desktop-tauri-2).

## What is in the atlas

| Explorer | Records | Meshes in 3D | Grouping records |
| --- | --- | --- | --- |
| Full body | 87 | 86 | 1 (`lungs`) |
| Brain | 39 | 32 | 7 (`cerebrum`, hemispheres, `brainstem`, `cerebral-cortex`, `basal-ganglia`, `diencephalon`) |

Three records (the pituitary, the pineal gland and the optic nerve) belong to both
explorers and are rendered in each with the same identifier, so the full dataset is
123 distinct records, not 126.

Records cover the skeletal (bones and joints), muscular, nervous, cardiovascular
(heart, chambers, valves, great vessels), respiratory, digestive, urinary,
endocrine and reproductive systems, plus a dedicated brain dataset: lobes, insula,
cortex, white matter, central and lateral sulci, thalamus, hypothalamus,
hippocampus, amygdala, caudate, putamen, globus pallidus, corpus callosum,
lateral/third/fourth ventricles, cerebellum, midbrain, pons, medulla, meninges,
middle and anterior cerebral arteries, the basilar artery and the cranial nerves.

Each record carries: name, Latin name, scientific synonym, category, system,
region, location, functions, description, category-specific attributes
(origin/insertion/action/innervation for muscles, articulations and landmarks for
bones, supply and relations for organs, connections for brain structures),
terminology, notable facts and references.

## Interaction

| Input | Result |
| --- | --- |
| Drag | Orbit |
| Scroll | Zoom toward the cursor |
| Right-drag | Pan |
| Click | Select the structure under the cursor |
| Click again | Step through the structures overlapping that point |
| Focus | Frame the selection with the camera |
| Isolate | Draw only the selection (and its children) |
| Layer eye / opacity | Hide a system or make it translucent |
| Section plane (brain) | Sagittal, coronal or axial cut with an offset |
| Hemisphere separation (brain) | Move the two hemispheres apart |

The brain explorer has its own camera, its own sidebar hierarchy (systems, brain
regions, structures) and its own section controls; the visual identity is shared.

## Architecture

```
src/
  types/anatomy.ts      canonical data model (records, shapes, relations)
  data/                 anatomical records, systems, tours, assembly, validation
    skeletal | muscular | nervous | cardiovascular | respiratory
    digestive | urinary | endocrine | reproductive | brain
    index.ts            projection into body/brain explorers, hierarchy, search glue
  lib/
    geometry.ts         primitives -> merged BufferGeometry per structure
    search.ts           weighted name/Latin/synonym/term search
    bodyShell.ts        translucent body envelope (display only)
  scene/                R3F scene: body, brain, picker, camera, lights, overlays
  store/                Zustand state (selection, layers, isolation, sections)
  components/           3D-first UI: sidebar, info panel, graph, learning, assistant
backend/                FastAPI + SQLite metadata service (optional)
src-tauri/              Tauri 2 desktop shell
tests/                  integrity, search, geometry
scripts/                dataset export, sample GLB generator
```

Deliberate separation:

- **Records** describe anatomy and never contain rendering code.
- **Geometry** is built from each record's primitive description, one merged mesh
  per structure; nothing is merged across structures, so picking is per structure.
- **Interaction** resolves a ray intersection to a structure id and therefore to a
  record. Repeated clicks cycle the intersection stack, so a heart chamber inside
  the heart (or the thalamus behind the cortex) is reachable without pretending
  it lies on the surface.
- **State** holds only view state (selection, layers, isolation, section, notes).

## Selection and the picker

A single scene-wide raycast pass drives hover and selection. Body records are
authored in body space (metres, +Y superior, +X to the subject's left, +Z
anterior). Brain records are authored in their own brain space (1 unit = 100 mm,
origin at the centre of the brain), and `lib/geometry.ts` converts that space into
body space once — scale `BRAIN_SCALE` (0.1) then offset `BRAIN_CENTER` — so the
procedural brain records sit in the same head frame as the imported brain meshes.

Grouping records — `lungs` in the body explorer and `cerebrum`, both hemispheres,
`brainstem`, `cerebral-cortex`, `basal-ganglia` and `diencephalon` in the brain
explorer — exist as records but have no mesh: they are represented in 3D by their
children, which the information panel states explicitly.

## The brain explorer

- The brain explorer is shared by both reference bodies: the brain is one
  reference organ, so it uses one set of meshes, one camera and one selection
  system regardless of the body configuration. Switching male ↔ female in the
  brain explorer never changes or empties the scene.
- Paired structures (lobes, insula, sulci, thalamus, hippocampus, amygdala,
  basal ganglia, lateral ventricles, arteries) are authored on the left and drawn
  once per hemisphere. The separation control moves each copy inside its own
  hemisphere group, so the anatomy the user selects actually separates.
- Midline structures (corpus callosum, brainstem, third and fourth ventricles,
  cerebellum, white matter, meninges) stay in the midline group. Membranes are
  drawn as a faint veil rather than a closed surface, so the meninges never hide
  the nervous tissue they enclose.
- Sections use renderer clipping planes (sagittal/coronal/axial, with an offset
  slider and a "show other half" switch), applied to every brain material.
- The occipital surface patches, lobes and sulci are an authored approximation of
  the sulcal boundaries, not an individual subject's segmentation.

## Layers

Skin envelope, per-system visibility, per-system opacity, and presets (complete
anatomy, skeleton only, muscular system, internal organs, nervous system,
circulatory system, brain anatomy). Layers combine freely.

## Data, validation and tests

`data/index.ts` assembles the explorers and exposes `validateAnatomy()`. The test
suite asserts **zero validation errors**, so a record cannot be added with a
dangling relation, a missing reference, an empty description or a duplicate slug
without failing `bun run test`.

```bash
bun run test
# Atlas integrity, search by common/Latin/synonym/term, geometry and mirroring
```

Search is weighted across common names, Latin names, scientific synonyms,
terminology, system and region; it can be scoped to the current explorer or both.

## Metadata service (optional)

```bash
cd backend
python -m venv .venv
.venv/Scripts/python -m pip install -r requirements.txt   # Windows
.venv/Scripts/python -m uvicorn main:app --reload --port 8010
```

Endpoints: `/api/health`, `/api/systems`, `/api/structures`,
`/api/structures/{id}`, `/api/structures/{id}/related`, `/api/search`, `/api/graph`.

SQLite is seeded from `data/anatomy.json`, which is exported from the canonical
TypeScript dataset:

```bash
bun run export:data
```

The desktop app does not require the service. It exists so the same records are
available over HTTP for native/desktop work and for verification.

## Anatomical assets (BodyParts3D)

The 3D anatomy is the **BodyParts3D 4.0** segmented human model, not authored
primitives. Downloads and licensing:

- Source: <https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html>
- Dataset: `partof_BP3D_4.0_obj_99.zip` (PART-OF tree, polygon reduction 99 %)
- Licence: **CC BY 4.0** — "BodyParts3D, © The Database Center for Life Science
  licensed under CC Attribution 4.0 International". Attribution is repeated in the
  information panel of every imported structure.

```bash
# one-time: download and extract the source archive into .cache/bodyparts3d
bun run assets:build   # convert, compress, write public/anatomy + assets/manifests
```

The build reads `assets/crosswalk.json` (record → source name patterns, with
aggregate deduplication), writes one GLB per record under
`public/anatomy/<system>/<id>.glb`, and regenerates:

- `assets/manifests/structures.json` — id, names, system, file, bytes,
  triangles, bounds, licence, attribution and **every source part** with its FMA
  concept id and side;
- `assets/manifests/relationships.json` — source part-of edges;
- `assets/manifests/asset-index.json` — coverage, totals and the records that
  keep a procedural reconstruction;
- `src/data/assets.ts` — the typed runtime manifest.

Procedural records (muscles, joints, nerves, glands and pelvic organs that the
source does not segment) were authored in a pelvis-centred frame, with y = 0 at
the pelvic girdle, while the segmented BodyParts3D assets are floor-referenced.
`lib/geometry.ts` therefore applies one documented authoring-frame correction
(`PROCEDURAL_OFFSET`, +0.87 m in y and +0.092 m in z, the median offset of the
45 records that have both a procedural part and a segmented asset) to every
procedural body record. Brain records instead use `BRAIN_SCALE` and
`BRAIN_CENTER`: they are authored in brain space at ten times life size around
the centre of the brain, so without the conversion the meninges become a 1.8 m
sphere at the feet instead of a sheath inside the head.

A mirrored record is authored on the subject's left only. The brain explorer
draws one hemisphere per group, but the body explorer draws one mesh per record,
so `structureGeometry` builds that single mesh with both sides. Every paired
skeletal muscle is marked `mirrored: true`, which is what keeps the default
full-body view symmetric instead of showing the muscular system on one side only.

Conversion keeps every source part as its own glTF node, named with its English
source name and carrying `extras: { fma, part, side }`. So picking resolves to
the exact part (a single rib, a chamber, a gyrus), while selection, isolation,
focus, labels and the record panel still work per structure. BodyParts3D's
millimetres are converted to body space in metres as `(x, z, -y) / 1000`, without
rescaling anything per structure, so relative anatomy is preserved.

Sources designed for this atlas but not bundled: **Z-Anatomy**
(<https://github.com/Z-Anatomy/Models-of-human-anatomy>, CC BY-SA 4.0) is the
reference project built on BodyParts3D, but publishes Blender/FBX templates
rather than per-part web GLB, so BodyParts3D is the direct source.

Both configurations draw **one** reference body: the BodyParts3D model, with the
same skin, skeleton, muscles, vessels and organs. Only the reproductive organs
differ — `testis`, `prostate` and `penis` in the male body, `uterus`, `ovary`,
`fallopian-tubes` and `vagina` in the female body — and each of those records
names its configuration in a `sex` field, so the renderer draws exactly one set.
Switching sex therefore swaps the pelvic organs and leaves every other system,
the camera and the selection behaviour untouched.

A female pelvis is not identical to a male one, so this is a reproductive swap
on a shared reference body rather than a female-segmented model. The panel says
so for the four replaced records instead of implying female-specific geometry.

The **NIH Human Reference Atlas** (HRA) female source meshes are not used by the
current scene and are excluded from source control. Mixing that organ set with
the BodyParts3D body put two differently proportioned bodies in one scene; the
atlas now uses one shared reference body.

## Importing a 3D model

The information panel's **3D model** section replaces a structure's procedural
geometry with a GLB you are licensed to use. The imported mesh is normalised into
that structure's bounding volume and tagged with its id, so selecting, isolating
and reading the record keep working. Imported files are never uploaded; only an
in-memory object URL is used.

`bun run make:sample` writes `public/models/sample.glb`, an octahedral placeholder
that exists to demonstrate and test the import path. It is generated geometry, not
anatomical data.

## Desktop (Tauri 2)

`src-tauri/` configures a Tauri 2 shell around the Vite build:

```bash
bun run desktop:dev     # requires the Rust toolchain and @tauri-apps/cli
bun run desktop:build
```

Prerequisites that are **not** vendored here:

- a Rust toolchain (`rustup`, stable);
- `@tauri-apps/cli` (`bun add -d @tauri-apps/cli`);
- a bundle icon at `src-tauri/icons/icon.ico`, generated once with
  `bun x tauri icon <source.png>`.

The desktop shell is configuration only in this checkout; it was not compiled here
(no Rust toolchain in this environment), so `tauri build` is unverified.

## Optional AI assistant

A bring-your-own OpenAI-compatible endpoint. It is disabled until you enter an
endpoint, model and key in the assistant's Setup panel; those values stay in this
browser's local storage and are sent only to the endpoint you chose. Answers are
grounded in the selected record's content and references, and the system prompt
forbids inventing citations. The atlas is fully functional without it.

It speaks the OpenAI chat-completions shape, so any compatible provider works
without new code: OpenAI itself, Gemini through its compatibility layer
(`https://generativelanguage.googleapis.com/v1beta/openai` plus a Gemini model
name), or a local server such as Ollama. The assistant appends
`/chat/completions` to whatever base URL is entered, which is why the base URL —
not the full method URL — is what goes in the field. There is no server-side key
and nothing to commit: a visitor supplies their own.

## Performance

- One merged geometry per structure; nothing is merged globally.
- Geometry is built lazily and cached; each muscle belly is one lofted surface
  (a fusiform profile sampled per ring), not two tapered halves.
- Only visible layers are drawn; a hidden system's GLBs are never fetched.
- Rendering: N8AO ambient occlusion, ACES tone mapping, a lightformer
  environment for specular shape, contact shadows under the reference floor and
  a restrained bloom kept below the specular peak. Muscle fibre normal and
  roughness maps are generated in memory, so no texture is downloaded.
- The graph is a 2D SVG projection, not a second WebGL scene.

## Verified in this checkout

Checked on this machine (Windows, Bun 1.4, Node 24):

- `bun x tsc --noEmit` passes.
- `bun x vitest run` passes 36/36 tests (atlas integrity, search, geometry,
  mirroring, the asset manifests, GLB contents, FMA ids and coverage, and the
  sex-specific pelvic organ sets).
- `bun run assets:build` reproducibly writes 224 structure assets (1,070 source
  parts, 3,752,948 triangles) plus the skin envelope, with all three manifests.
- `bun run build` succeeds. Vite warns that the single JS chunk is about 1.7 MB;
  the atlas is a desktop application, not a public web page, so it is kept in one
  chunk rather than code-split.
- In the browser the body view requested 163 GLB assets with no failed request
  and no console error; selecting `First rib` in the atlas list loaded
  `first-rib.glb` and showed the record with its location, functions,
  description, source parts and FMA ids.
  In the brain explorer, clicking selected `Frontal lobe` with its source part
  id; the record panel showed the BodyParts3D source, CC BY 4.0 and the
  attribution string. No console or WebGL errors appeared.
- The dev server runs at <http://127.0.0.1:5177>.
- The FastAPI service was started against a fresh SQLite database: it seeded 123
  records and `/api/health`, `/api/systems`, `/api/structures`, one structure,
  `/related` and `/api/graph` all answered 200 with the expected records
  (`/api/search?q=hippocampus` returns the hippocampus, amygdala and temporal lobe).

Not verified here: the Tauri shell was not compiled (no Rust toolchain in this
environment); and the isolate, focus, layer-opacity and section-plane controls were
not visually checked beyond the type check and the geometry tests.

## Limitations

Read this before relying on the atlas:

1. **The imported anatomy is a decimated educational dataset, not a clinical
   scan.** It is BodyParts3D at 99 % polygon reduction, a male model segmented
   from one cadaver; it is not patient-specific and has no clinical validation.
2. **39 records keep a procedural reconstruction.** The source does not segment
   them, so they are authored from primitives and marked as such in their record:
   all 11 skeletal-muscle records (only pectoralis major and the diaphragm have
   source parts), the shoulder/elbow/hip/knee joints, the brachial plexus and the
   median, sciatic, vagus and optic nerves, the nasal cavity, pharynx, larynx,
   oral cavity and alveoli, the thyroid and adrenal glands, the pancreatic
   islets, uterus, ovary and testis, and in the brain the thalamus, amygdala,
   caudate, putamen, globus pallidus, corpus callosum, meninges, cranial nerves
   and the central and lateral sulci. The `vertebral-column` aggregate draws no
   geometry of its own; its vertebrae are the imported individual meshes.
3. **Lobe surface comes from the source cortex, not a parcellation scheme.** The
   frontal, parietal, temporal and occipital records are the source cortex gyri
   of each lobe; named gyri are described in the lobe records, and the sulci are
   described but not separately meshed.
4. **Deep structures are reached by repeated clicking** through the intersection
   stack, by the sidebar, or by isolation — not by pretending they lie on the
   surface.
5. **The model is not complete.** Hand and foot bones are separate source meshes,
   but some named muscles, nerves, vessels and foramina are not segmented in the
   source. The relevant records state this.
6. **No clinical use.** Nothing here is validated for diagnosis, treatment,
   procedural planning or surgical navigation, and no content should be used as a
   substitute for a licensed anatomical reference or a clinician's judgement.
7. **The bundled anatomy is one BodyParts3D reference model.** It is
   redistributed under CC BY 4.0 with its attribution; no Z-Anatomy asset is
   included. The HRA female organ meshes are present in `public/anatomy-female`
   (CC BY 4.0) but are no longer drawn. See [ATTRIBUTION.md](ATTRIBUTION.md).
8. **Male and female share one body.** Switching sex swaps the four female and
   three male pelvic records and nothing else: there is no separate female
   model, no rescaled male skeleton and no organ substitution between the two.
   Because the shared body is the reference model, the female configuration is a
   reproductive swap rather than a female-segmented pelvis; do not present it as
   female-specific skeletal or muscular geometry. Male and female comparison
   view and camera presets are not implemented.
9. **The HRA source files remain on disk, unused.** `public/anatomy-female` is
   330 MB and is no longer fetched by any code path, so it costs nothing at
   runtime but plenty in a repository. It can be deleted; the attribution in
   [ATTRIBUTION.md](ATTRIBUTION.md) covers whichever files you keep.

## Licence and attribution

See [ATTRIBUTION.md](ATTRIBUTION.md). Anatomical nomenclature follows the
Terminologia Anatomica; descriptive content was written against Gray's Anatomy,
Netter's Atlas, Moore's Clinically Oriented Anatomy and, for the brain, NeuroNames
and the Allen Human Brain Reference Atlas.
