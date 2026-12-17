# Science 6 · Waves: light waves, sound (particle) waves and water waves
### Outline for the arcade's grade 6 waves content

Use this file as the source of truth for what the waves content covers. The questions live in
`waves.ts` (identical copies in `games/dojo-tower/src/dojo/waves.ts` and
`games/lost-library/src/library/waves.ts`; change both together). Two games use it:

- **Dojo Tower** → SCIENCE → **Waves: light, sound & water**. The climb meets ten wave masters, from
  Captain Crest to Professor Spectrum.
- **Quest of the Lost Library** → **Quest 6, The Wave Lab**. Every Question Door and guardian asks about
  waves, and each wing sticks to its own kind of wave.

Both games' menu link is `?topic=waves`. The arcade menu shows Waves as a Science topic chip.

---

## 1. Standard

North Carolina Standard Course of Study for Science (adopted 2023), grade 6, strand **PS.6.3**:
*understand the properties of waves and the wavelike property of energy in seismic waves, light waves and
sound waves.*

| Code used | What it covers here | Notes |
|---|---|---|
| `PS.6.3.1` | Use a model of a simple wave to explain wave properties: crest, trough, amplitude, wavelength, frequency, energy. Also covers how waves move energy and not matter, mechanical vs. electromagnetic waves, transverse vs. longitudinal waves, water waves and seismic waves. | Water waves are the everyday "model of a simple wave", so they use this code. |
| `PS.6.3` (standard level) | Sound and hearing; light, the EM spectrum and sight. | Sources disagree about the second objective. Some give PS.6.3.2 as *sound waves and hearing* (vibration rate, medium), and others give it as *the electromagnetic spectrum, visible light and sight*. Following `kit/banks/science/NOTES.md`, items use the standard-level code until the DPI document is checked. **To do:** confirm against the official NC SCOS PDF (dpi.nc.gov). |

Neighbouring standards that the Waves topic also draws on at other grades (kit banks): PS.2.2 (sound and
vibration), PS.4.3 (reflection, refraction, absorption), PS.Phy.7 (physics waves).

---

## 2. Learning objectives (what a student should be able to do)

1. **Wave basics.** A wave is a disturbance that carries **energy** from place to place without carrying the
   matter along. Every wave starts with a **vibration**. **Mechanical** waves (sound, water and seismic waves)
   need a **medium**. **Electromagnetic** waves (light, radio and X-rays) can cross empty space.
2. **Model of a simple wave.** Name and use crest, trough, rest position, **amplitude** (measured from the
   rest line), **wavelength** (crest to crest) and **frequency** (waves per second, in hertz). Bigger amplitude
   means more energy. At the same speed, higher frequency means a shorter wavelength. Read simple numbers
   off a model: 3 waves in 6 m means a 2 m wavelength, and 10 waves in 5 s means 2 Hz.
3. **Particles in waves ("particle waves").** In a **transverse** wave (rope), particles move up and down,
   across the wave's direction. In a **longitudinal** (compression) wave (sound, spring toy), particles move
   back and forth along it, making **compressions** and **rarefactions**. Each particle only vibrates in place
   and passes the energy on. Sound is usually fastest in solids, slower in liquids and slowest in gases, and
   it can't travel through a vacuum.
4. **Water waves.** Most ocean waves get their energy from **wind**. Surface water particles move in small
   **circles**, so a floating gull or duck bobs in place. Waves **break** when the shallow bottom slows their
   base. Tsunamis come from undersea earthquakes. Waves can **reflect** (seawall), **diffract** (spread
   through a gap) and be **absorbed** (marsh grass, dunes). Taller waves carry more energy and cause more erosion.
5. **Seismic waves.** An earthquake's energy travels as seismic waves. **P waves** are longitudinal and
   fastest, so they arrive first. **S waves** are transverse and can't pass through liquids, which is how
   scientists learned the outer core is liquid. A seismograph's amplitude shows how much energy a quake released.
6. **Sound and hearing.** Sound starts with vibrations. **Pitch** comes from frequency and **loudness** from
   amplitude (decibels). The eardrum vibrates first. Echoes are reflected sound and echolocation uses them.
   Soft materials absorb sound. Sound travels about 343 m/s in air, so you see lightning before you hear thunder.
7. **Light and the EM spectrum.** In order: radio, microwave, infrared, visible light, ultraviolet, X-rays and
   gamma rays. Radio waves have the longest wavelength, and gamma rays have the highest frequency and the most
   energy. Red has the longest wavelength of the visible colors. Uses: UV and sunscreen, X-rays of bones,
   infrared as heat, microwaves and remotes. Light reaches us from the sun in about 8 minutes. *Enrichment:*
   light also comes in tiny packets of energy called **photons**, which is the "wave and particle" idea.
8. **Light and sight.** We see objects because light **reflects** into our eyes, and eyes don't send out
   light. **Refraction** explains the bent straw and the prism rainbow. Materials can be **transparent**,
   **translucent** or **opaque**. An object's color is the light it reflects: a green leaf absorbs the other
   colors. Black absorbs light and warms up. The law of reflection says the angle in equals the angle out.
   The lens focuses light onto the **retina**.

---

## 3. Misconceptions the distractors target

| Misconception | Where |
|---|---|
| "Waves carry the water (or air) along with them." | the duck, gull and stadium-wave items; "each air particle flies to your ear" |
| "The moon makes everyday ocean waves." | the wind item (the moon makes tides) |
| "Amplitude is crest-to-trough height." | the 30 cm amplitude item (60 cm is the trap) |
| "Shaking faster makes taller waves." | the jump-rope item (frequency up, wavelength down) |
| "Sound can travel in space." / "Light needs air." | wave basics items |
| "Sound is fastest in air." | the solids, liquids and gases item; the table-tap item |
| "Pitch = loudness." | the pitch / amplitude / volume-knob items |
| "We see because our eyes send out light." | the light-and-sight items |
| "A red apple absorbs red." / "A black shirt reflects light." | the color items |
| "Water waves are only up-and-down (transverse)." | water particles move in circles |

---

## 4. Skill tags (shown on each question)

`Wave basics` · `Wave properties` · `Particles in waves` · `Water waves` · `Seismic waves` ·
`Sound and hearing` · `Light and the EM spectrum` · `Light and sight`

The Wave Lab's wings use these tags (`AreaDef.skills`):

| Wing | Skills | Item | Guardian |
|---|---|---|---|
| Prism Hall | Light and the EM spectrum, Light and sight | Prism Lens (reveal) | Glimmer, the Rainbow Firefly |
| Echo Studio | Sound and hearing, Particles in waves | Tuning Fork (echo) | Professor Squeaks, the Echolocating Bat |
| Wave Tank | Water waves, Wave properties, Wave basics, Seismic waves | Bubble Board (bubble) | Shelldon Swell, the Surfing Sea Turtle |
| The Spectrum Beacon (final) | all eight | none | Old Static, the Fuzzy Noise Cloud |

---

## 5. Rules for writing items

- Write each item with four choices and the correct one first (`answer: 0`). The decks shuffle them. Every
  choice must be a believable mistake, never a joke.
- The prompt is 140 characters or fewer and the explanation 20–220 characters. The explanation teaches the
  idea; it doesn't just say "correct".
- An item is "quick" (used on Dojo gold scrolls) when the prompt is 100 characters or fewer and every choice
  is 14 or fewer. This is computed automatically. Keep at least 30 quick items.
- No passages. Every item has to work on a Question Door, a floor master and a scroll.
- Keep at least 6 items per skill tag and at least 60 in total. Both games' `npm test` check this.
- Grade 6 only. At other grades, the Waves topic uses the kit's own wave items and the grades next to it
  (the arcade's normal pooling rule). Waves is offered at grades 3 and 5–8. Grade 4 has too few wave items
  of its own and its neighbours to offer it.

---

## 6. Out of scope (for now)

The wave equation with variables (v = fλ, which is grade 12 Physics PS.Phy.7), the Doppler effect,
interference patterns, lenses and focal length, the photoelectric effect and quantum ideas beyond the word
"photon", and decibel arithmetic.
