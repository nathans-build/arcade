import type { Question } from "../kit/types";

/*
 * Grade 6 WAVES set: light waves, sound (particle) waves, water waves and seismic waves.
 * Source of truth: docs/science6-waves.md (learning objectives, vocabulary, misconceptions).
 * This file is identical in Dojo Tower (src/dojo/waves.ts) and Quest of the Lost Library
 * (src/library/waves.ts); change both together.
 *
 * NC Standard Course of Study for Science (2023), grade 6, strand PS.6.3: understand the properties of
 * waves and the wavelike property of energy in seismic waves, light waves and sound waves.
 *   PS.6.3.1  use a model of a simple wave to explain wave properties (amplitude, wavelength,
 *             frequency, crest, trough), energy moving without matter, and seismic, light and sound waves.
 *   PS.6.3    sound and light items use the standard-level code because sources disagree on whether
 *             PS.6.3.2 is "sound waves and hearing" or "the electromagnetic spectrum and sight".
 * Water waves are the everyday "model of a simple wave", so they are tagged PS.6.3.1.
 *
 * Correct choice first (answer 0); decks shuffle at runtime. `quick` is computed from the lengths
 * (prompt <= 100 characters, every choice <= 14), the kit's rule for arcade-speed items.
 * No passages: every item works on a Question Door, a floor master and a gold scroll.
 */

type Row = [standard: string, skill: string, prompt: string, choices: [string, string, string, string], explanation: string];

export const WAVE_SKILLS = [
  "Wave basics",
  "Wave properties",
  "Particles in waves",
  "Water waves",
  "Seismic waves",
  "Sound and hearing",
  "Light and the EM spectrum",
  "Light and sight",
] as const;

const B = "Wave basics";
const P = "Wave properties";
const M = "Particles in waves";
const W = "Water waves";
const E = "Seismic waves";
const S = "Sound and hearing";
const L = "Light and the EM spectrum";
const V = "Light and sight";
const O1 = "PS.6.3.1";
const O = "PS.6.3";

const ROWS: Row[] = [
  // ------------------------------------------------------------ wave basics
  [O1, B, "A wave is a disturbance that carries...", ["Energy", "Water", "Air", "Matter"],
    "A wave carries energy from place to place. The matter it travels through mostly stays where it was."],
  [O1, B, "A wave moves energy from one place to another without moving...", ["Matter along", "Any energy", "At all", "Very fast"],
    "Waves move energy, not matter. A stadium wave travels around the stands, but every fan stays in their seat."],
  [O1, B, "The material a wave travels through, like air, water or rock, is called the...", ["Medium", "Crest", "Vacuum", "Source"],
    "The medium is the stuff a wave moves through. Sound's medium is often air; ocean waves' medium is water."],
  [O1, B, "Every wave starts with a...", ["Vibration", "Magnet", "Shadow", "Battery"],
    "Waves start when something vibrates (moves back and forth), like a plucked string or a tapped drum."],
  [O1, B, "Which kind of wave needs a medium to travel?", ["Sound", "Light", "Radio", "X-ray"],
    "Sound is a mechanical wave: it needs particles to bump into each other. Light and radio waves do not."],
  [O1, B, "Which kind of wave can travel through empty space (a vacuum)?", ["Light", "Sound", "Water wave", "Seismic wave"],
    "Light is an electromagnetic wave, so it needs no medium. That's how sunlight crosses empty space to reach Earth."],
  [O1, B, "Waves that need a medium (sound, water and seismic waves) are called...", ["Mechanical", "Electromagnetic", "Invisible", "Magnetic"],
    "Mechanical waves travel by making the particles of a medium vibrate. Electromagnetic waves don't need a medium."],
  [O1, B, "Radio waves, microwaves, visible light and X-rays are all...", ["EM waves", "Sound waves", "Water waves", "P waves"],
    "They are all electromagnetic (EM) waves. They travel at the speed of light and can cross empty space."],
  [O1, B, "A rubber duck bobs as waves pass in a pool. After the waves pass, the duck is...",
    ["About where it was", "At the far wall", "At the bottom", "Gone"],
    "The duck moves up and down (and in a little circle) but stays in about the same place. The wave carried energy, not the duck."],
  [O1, B, "A wave reaches a wall and bounces back. That is called...", ["Reflection", "Refraction", "Absorption", "Vibration"],
    "Reflection is when a wave bounces off a surface. Echoes are reflected sound; mirrors reflect light."],

  // ------------------------------------------------------------ wave properties (a model of a simple wave)
  [O1, P, "The highest point of a wave is the...", ["Crest", "Trough", "Wavelength", "Medium"],
    "The crest is the top of a wave. The trough is the lowest point."],
  [O1, P, "The lowest point of a wave is the...", ["Trough", "Crest", "Amplitude", "Rest line"],
    "The trough is the bottom of a wave, the opposite of the crest."],
  [O1, P, "The distance from one crest to the next crest is the...", ["Wavelength", "Amplitude", "Frequency", "Speed"],
    "Wavelength is the length of one whole wave, from crest to crest or trough to trough."],
  [O1, P, "How far a wave rises from its rest position is its...", ["Amplitude", "Wavelength", "Frequency", "Trough"],
    "Amplitude is the height from the rest line to a crest (or the depth to a trough). More amplitude means more energy."],
  [O1, P, "Frequency is measured in...", ["Hertz (Hz)", "Meters", "Decibels", "Grams"],
    "Hertz means waves per second. A 5 Hz wave sends 5 waves past a point every second."],
  [O1, P, "Two waves move at the same speed. The one with the higher frequency has a...",
    ["Shorter wavelength", "Longer wavelength", "Bigger amplitude", "Slower speed"],
    "At the same speed, more waves per second means each wave must be shorter. Frequency up, wavelength down."],
  [O1, P, "For a water wave, which change carries MORE energy?", ["Bigger amplitude", "Smaller amplitude", "Fewer waves", "Lower crests"],
    "Taller waves (bigger amplitude) carry more energy. That's why big storm waves can move rocks."],
  [O1, P, "A wave diagram shows 3 whole waves in 6 meters of rope. What is the wavelength?",
    ["2 meters", "3 meters", "6 meters", "18 meters"],
    "Wavelength = length ÷ number of waves = 6 m ÷ 3 = 2 m."],
  [O1, P, "10 waves pass a pier in 5 seconds. What is the frequency?", ["2 Hz", "5 Hz", "10 Hz", "50 Hz"],
    "Frequency = waves ÷ seconds = 10 ÷ 5 = 2 waves per second, which is 2 hertz."],
  [O1, P, "A crest is 30 cm above the rest line. The trough is 30 cm below it. What is the amplitude?",
    ["30 cm", "60 cm", "15 cm", "0 cm"],
    "Amplitude is measured from the rest line to the crest, not crest to trough. So it is 30 cm."],
  [O1, P, "You shake a jump rope faster but just as high. What happens to the waves?",
    ["Shorter waves", "Taller waves", "Longer waves", "No waves"],
    "Shaking faster raises the frequency. The speed in the rope stays the same, so each wave gets shorter."],
  [O1, P, "On a wave model, the flat middle line the wave goes above and below is the...",
    ["Rest position", "Crest", "Wavelength", "Trough"],
    "The rest position is where the medium sits with no wave. Amplitude is measured from it."],

  // ------------------------------------------------------------ particles in waves (transverse and longitudinal)
  [O1, M, "In a transverse wave, the particles move...", ["Up and down", "Along the wave", "Not at all", "In a line away"],
    "Transverse means across: the particles move up and down while the wave travels sideways, like a wave on a rope."],
  [O1, M, "In a longitudinal wave, the particles move...", ["Back and forth", "Up and down", "Not at all", "In a big loop"],
    "In a longitudinal (compression) wave, particles push back and forth along the same direction the wave travels."],
  [O1, M, "Sound waves in air are...", ["Longitudinal", "Transverse", "EM waves", "Not waves"],
    "Sound squeezes and spreads air particles back and forth in the direction it travels, so it is longitudinal."],
  [O1, M, "In a sound wave, the places where particles are squeezed close together are...",
    ["Compressions", "Rarefactions", "Troughs", "Crests"],
    "Compressions are crowded regions. Rarefactions are the spread-out regions between them."],
  [O1, M, "In a sound wave, the places where particles are spread far apart are...",
    ["Rarefactions", "Compressions", "Crests", "Amplitudes"],
    "Rarefactions are where particles are spread out. A sound wave is a pattern of compressions and rarefactions."],
  [O1, M, "You push and pull one end of a stretched spring toy. The wave you make is...",
    ["Longitudinal", "Transverse", "Light", "A vacuum"],
    "The coils bunch up and spread out along the spring, the same way the wave moves: a longitudinal wave."],
  [O1, M, "You flick a rope up and down. The wave you make is...", ["Transverse", "Longitudinal", "Sound", "Seismic"],
    "The rope moves up and down while the wave moves along the rope, so it is a transverse wave."],
  [O1, M, "Sound usually travels fastest through...", ["Solids", "Liquids", "Gases", "Empty space"],
    "In solids the particles are packed close and linked tightly, so the vibration passes along fastest. Sound can't cross empty space."],
  [O1, M, "Why can't sound travel in outer space?", ["No particles", "Too cold", "Too dark", "Too far"],
    "Sound is passed along by particles bumping into each other. Space is a near-vacuum with almost no particles."],
  [O1, M, "As a sound wave passes, each air particle...",
    ["Vibrates in place", "Flies to your ear", "Stops moving", "Turns into light"],
    "Each particle only jiggles back and forth and passes the energy to its neighbor. The air from the drum never reaches you."],
  [O1, M, "Put your ear on a table while a friend taps the far end. The tap sounds louder because sound...",
    ["Travels well in solids", "Can't go in air", "Is a light wave", "Gets slower"],
    "Tightly packed particles in a solid pass the vibration along very well, so the tap sounds louder and arrives sooner."],

  // ------------------------------------------------------------ water waves
  [O1, W, "Most ocean waves get their energy from...", ["Wind", "The moon", "Fish", "Sand"],
    "Wind blowing across the water pushes on its surface and gives waves their energy. (The moon's pull makes tides, not everyday waves.)"],
  [O1, W, "As an ocean wave passes, water particles near the surface move in...", ["Circles", "Straight lines", "Zigzags", "No way"],
    "Surface water particles travel in small circles: up, forward, down and back. The water ends up about where it started."],
  [O1, W, "A seagull floats on the ocean as waves pass. It mostly...", ["Bobs up and down", "Rides to shore", "Sinks", "Flies away"],
    "The gull moves up and down in a small circle because the wave moves energy, not the water (or the gull)."],
  [O1, W, "Waves break on the beach because the shallow bottom...", ["Slows the base", "Speeds the top", "Adds wind", "Stops the moon"],
    "Near shore the bottom of the wave drags on the sand and slows down, while the top keeps going and tips over."],
  [O1, W, "Wind blows harder and longer over the ocean. The waves get...", ["Taller", "Smaller", "Colder", "Saltier"],
    "Stronger wind for longer adds more energy, and more energy means bigger amplitude (taller waves)."],
  [O1, W, "A tsunami is a huge wave usually started by...", ["An earthquake", "A storm cloud", "A boat", "The sun"],
    "An undersea earthquake (or landslide) suddenly shoves a giant amount of water, sending enormous waves across the ocean."],
  [O1, W, "Waves pass through a gap in a harbor wall and spread out behind it. This bending is...",
    ["Diffraction", "Reflection", "Absorption", "Evaporation"],
    "Diffraction is a wave bending around an obstacle or spreading out through a gap. Sound does it too, which is why you hear around corners."],
  [O1, W, "Ocean waves hit a seawall and travel back out to sea. This is...", ["Reflection", "Refraction", "Absorption", "Diffraction"],
    "The waves bounce off the wall: reflection. Rocks, sand and marsh grass absorb wave energy instead."],
  [O1, W, "A pebble is dropped in a pond. The ripples move outward, carrying energy...", ["In all directions", "Only north", "Into the pebble", "Up to the sky"],
    "Ripples spread out in rings in every direction from where the energy entered the water."],
  [O1, W, "Which carries the most energy toward a beach?", ["3 m waves", "1 m waves", "Flat water", "Tiny ripples"],
    "Taller waves have bigger amplitude, so they carry the most energy. That's why big waves cause more beach erosion."],
  [O1, W, "Marsh grass and sand dunes protect the coast by...", ["Absorbing waves", "Making waves", "Reflecting light", "Adding wind"],
    "Plants and sand soak up (absorb) wave energy, so less of it reaches homes and roads behind them."],

  // ------------------------------------------------------------ seismic waves
  [O1, E, "Waves of energy that travel through Earth during an earthquake are...", ["Seismic waves", "Light waves", "Radio waves", "Tides"],
    "Seismic waves carry an earthquake's energy through rock. Seismographs record them."],
  [O1, E, "Which seismic waves arrive first at a station?", ["P waves", "S waves", "Surface waves", "Tides"],
    "P (primary) waves are the fastest, so they arrive first. They are longitudinal, like sound."],
  [O1, E, "S waves can travel through solids but NOT through...", ["Liquids", "Rock", "Mountains", "Crust"],
    "S (secondary) waves are transverse and can't pass through liquids. That clue helped scientists learn Earth's outer core is liquid."],
  [O1, E, "The tool that records seismic waves is a...", ["Seismograph", "Telescope", "Thermometer", "Prism"],
    "A seismograph draws the shaking as a wavy line. A taller line means bigger amplitude: a stronger quake."],
  [O1, E, "On a seismograph, which shows the most energy?", ["Tallest wiggles", "Flattest line", "Thin wiggles", "A blank page"],
    "Bigger amplitude on the seismograph means more energy released by the earthquake."],
  [O1, E, "P waves push and pull rock in the direction they travel, so they are...", ["Longitudinal", "Transverse", "Light", "Surface waves"],
    "P waves squeeze and stretch rock along their path, like sound in air: longitudinal waves."],

  // ------------------------------------------------------------ sound and hearing
  [O, S, "All sounds are made by...", ["Vibrations", "Light", "Magnets", "Heat"],
    "Sound starts with something vibrating: a guitar string, a drum skin or your vocal cords."],
  [O, S, "How high or low a sound is (its pitch) depends on its...", ["Frequency", "Amplitude", "Color", "Medium"],
    "Faster vibrations (higher frequency) make a higher pitch. Slow vibrations make a low pitch."],
  [O, S, "How loud a sound is depends on its...", ["Amplitude", "Frequency", "Pitch", "Wavelength"],
    "A bigger amplitude carries more energy, so the sound is louder. Loudness is measured in decibels (dB)."],
  [O, S, "Loudness is measured in...", ["Decibels", "Hertz", "Meters", "Degrees"],
    "Decibels (dB) measure loudness. Sounds above about 85 dB for a long time can hurt your hearing."],
  [O, S, "A short, tight guitar string vibrates fast. Its sound has a...", ["High pitch", "Low pitch", "No pitch", "Loud echo"],
    "Shorter, tighter strings vibrate faster (higher frequency), which we hear as a higher pitch."],
  [O, S, "The part of your ear that vibrates first when sound arrives is the...", ["Eardrum", "Retina", "Lens", "Tongue"],
    "Sound waves make your eardrum vibrate. Tiny bones and the cochlea pass the vibrations on, and nerves send a signal to your brain."],
  [O, S, "An echo is a sound wave that...", ["Reflected", "Got absorbed", "Turned to light", "Sped up"],
    "An echo is sound that bounced (reflected) off a hard surface, like a canyon wall, and came back to you."],
  [O, S, "Soft curtains and carpet make a room quieter because they...", ["Absorb sound", "Reflect sound", "Make sound", "Speed sound"],
    "Soft, fluffy materials absorb sound energy instead of reflecting it, so there are fewer echoes."],
  [O, S, "Bats and dolphins find food by sending out sounds and listening for the...", ["Echoes", "Light", "Colors", "Heat"],
    "This is echolocation: the sound reflects off prey, and the echo tells the animal where it is."],
  [O, S, "You see lightning before you hear thunder because...", ["Light is faster", "Sound is faster", "Thunder is late", "Eyes are close"],
    "Light travels about 300,000 km each second; sound travels only about 343 m each second in air."],
  [O, S, "Sound travels about 343 meters each second in air. How far does it go in 3 seconds?",
    ["1,029 meters", "343 meters", "686 meters", "114 meters"],
    "Distance = speed × time = 343 m/s × 3 s = 1,029 m, about 1 kilometer."],
  [O, S, "Turning the volume up on a speaker makes the sound waves have a bigger...", ["Amplitude", "Frequency", "Pitch", "Speed"],
    "More volume means the speaker vibrates with bigger amplitude, sending more energy to your ears. The pitch stays the same."],

  // ------------------------------------------------------------ light and the electromagnetic spectrum
  [O, L, "The full range of electromagnetic waves, from radio to gamma rays, is the...",
    ["EM spectrum", "Rainbow only", "Sound range", "Seismograph"],
    "The electromagnetic spectrum: radio, microwave, infrared, visible light, ultraviolet, X-rays and gamma rays."],
  [O, L, "Which EM wave has the longest wavelength?", ["Radio waves", "Gamma rays", "X-rays", "Ultraviolet"],
    "Radio waves can be longer than a football field. Gamma rays are shorter than an atom."],
  [O, L, "Which EM wave has the highest frequency and the most energy?", ["Gamma rays", "Radio waves", "Microwaves", "Infrared"],
    "Gamma rays have the shortest wavelength, the highest frequency and the most energy."],
  [O, L, "Of the colors we can see, which has the longest wavelength?", ["Red", "Violet", "Blue", "Green"],
    "The rainbow goes red, orange, yellow, green, blue, indigo, violet, from longest wavelength to shortest."],
  [O, L, "Sunscreen protects your skin from...", ["Ultraviolet", "Radio waves", "Infrared", "Microwaves"],
    "Ultraviolet (UV) light has more energy than visible light and can burn skin. Sunscreen blocks much of it."],
  [O, L, "A doctor uses which EM wave to see your bones?", ["X-rays", "Radio waves", "Visible light", "Infrared"],
    "X-rays pass through skin and muscle but are blocked by bone, so bones show up on the picture."],
  [O, L, "You feel warmth from a campfire without touching it. That energy is mostly...", ["Infrared", "Ultraviolet", "Sound", "Gamma rays"],
    "Infrared waves carry heat energy. Night-vision cameras \"see\" the infrared that warm bodies give off."],
  [O, L, "Light from the sun reaches Earth in about...", ["8 minutes", "8 seconds", "8 days", "8 hours"],
    "Light travels about 300,000 km every second, the fastest speed there is, so it crosses 150 million km in about 8 minutes."],
  [O, L, "Scientists say light acts like a wave AND like a stream of tiny energy packets called...",
    ["Photons", "Protons", "Echoes", "Crests"],
    "Light is a wave, but it also comes in tiny packets of energy called photons. Higher-frequency light has more energetic photons."],
  [O, L, "A microwave oven, a TV remote and a radio all use...", ["EM waves", "Sound waves", "Water waves", "Seismic waves"],
    "Microwaves, infrared (most remotes) and radio waves are all parts of the electromagnetic spectrum."],
  [O, L, "Visible light is...", ["A small part", "All the EM waves", "Not an EM wave", "A sound wave"],
    "Our eyes can only see a tiny slice of the electromagnetic spectrum, between infrared and ultraviolet."],

  // ------------------------------------------------------------ light and sight
  [O, V, "We see most objects because light...", ["Reflects into eyes", "Comes from eyes", "Is absorbed", "Is sound"],
    "Light from a source (like the sun or a lamp) bounces off objects and into our eyes. Eyes don't send out light."],
  [O, V, "A straw looks bent in a glass of water because light...", ["Refracts", "Reflects", "Is absorbed", "Echoes"],
    "Light changes speed as it passes from water into air, so it bends (refracts). That makes the straw look broken."],
  [O, V, "A prism splits white light into a rainbow because each color...", ["Bends differently", "Is absorbed", "Echoes", "Stops"],
    "White light is a mix of colors. Each color refracts a different amount in the prism, so they spread apart."],
  [O, V, "A material that lets almost all light pass through, like clear glass, is...", ["Transparent", "Opaque", "Translucent", "Reflective"],
    "Transparent materials transmit light, so you can see clearly through them."],
  [O, V, "Wax paper lets some light through, but you can't see clearly through it. It is...", ["Translucent", "Transparent", "Opaque", "Invisible"],
    "Translucent materials let some light through but scatter it, so things look blurry."],
  [O, V, "A wooden door blocks all light. It is...", ["Opaque", "Transparent", "Translucent", "See-through"],
    "Opaque materials absorb or reflect all the light that hits them, so no light gets through and they cast shadows."],
  [O, V, "A green leaf looks green because it...", ["Reflects green", "Absorbs green", "Makes green", "Bends green"],
    "The leaf absorbs most other colors and reflects green light into your eyes."],
  [O, V, "A black T-shirt gets hot in the sun because black...", ["Absorbs light", "Reflects light", "Makes light", "Bends light"],
    "Black absorbs nearly all colors of light, and that absorbed energy warms the shirt. White reflects most light."],
  [O, V, "A smooth mirror shows a clear image because it...", ["Reflects evenly", "Absorbs light", "Refracts light", "Makes light"],
    "A smooth, shiny surface reflects light evenly, so the reflected rays keep their pattern and form an image."],
  [O, V, "The part of your eye that senses light and sends signals to the brain is the...", ["Retina", "Eardrum", "Pupil", "Eyelid"],
    "The lens focuses light onto the retina at the back of the eye. Its cells send signals to your brain through the optic nerve."],
  [O, V, "Light hits a mirror at 30° from straight-on. It reflects at...", ["30°", "60°", "90°", "0°"],
    "The law of reflection: the angle the light comes in at equals the angle it bounces off at."],
];

function make(i: number, r: Row): Question {
  const [standard, skill, prompt, choices, explanation] = r;
  const q: Question = {
    id: `sci-g6-wave-${String(i + 1).padStart(2, "0")}`,
    subject: "science",
    grade: "6",
    standard,
    skill,
    prompt,
    choices,
    answer: 0,
    explanation,
  };
  if (prompt.length <= 100 && choices.every((c) => c.length <= 14)) q.quick = true;
  return q;
}

/** The grade 6 waves set (all grade "6"). */
export const WAVES: Question[] = ROWS.map((r, i) => make(i, r));

const WAVE_CODE = /^PS\.(6\.3|4\.3|2\.2|Phy\.7)\b/;
const WAVE_WORDS = /\bwaves?\b|light|sound|spectrum|echo|pitch|seismic|vibrat|reflect|refract/i;

/**
 * True for a kit science item about waves (sound, light, water or seismic waves): its NC code is a
 * waves standard (PS.2.2 sound, PS.4.3 light, PS.6.3 waves, PS.Phy.7 waves), or its skill names one.
 * Items from this file always match.
 */
export function isWaveItem(q: Pick<Question, "subject" | "standard" | "skill">): boolean {
  if (q.subject !== "science") return false;
  return WAVE_CODE.test(q.standard.trim()) || WAVE_WORDS.test(q.skill);
}
