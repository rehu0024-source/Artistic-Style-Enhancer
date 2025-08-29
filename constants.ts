import type { Descriptor, InspirationTemplate } from './types';

export const DESCRIPTORS: Descriptor[] = [
  { id: 'photorealism', label: 'Photorealism', min: 0, max: 100, defaultValue: 85 },
  { id: 'futurism', label: 'Futurism', min: 0, max: 100, defaultValue: 50 },
  { id: 'serenity', label: 'Serenity', min: 0, max: 100, defaultValue: 20 },
  { id: 'motion', label: 'Motion', min: 0, max: 100, defaultValue: 30 },
  { id: 'mystery', label: 'Mystery', min: 0, max: 100, defaultValue: 15 },
  { id: 'vibrancy', label: 'Color Vibrancy', min: 0, max: 100, defaultValue: 60 },
  { id: 'floating', label: 'Floating / Spinning', min: 0, max: 100, defaultValue: 20 },
  { id: 'intricacy', label: 'Intricacy', min: 0, max: 100, defaultValue: 50 },
];

export const INSPIRATION_TEMPLATES: InspirationTemplate[] = [
    {
        id: 'composition',
        title: 'Visual Composition',
        description: 'Learn the art of guiding AI to craft perfectly balanced, eye-catching compositions through strategic prompt design.',
        imagePlaceholderColor: 'bg-gradient-to-br from-rose-500 to-orange-400',
        prompt: 'A single, adorable, fluffy plushie creature sitting in the center of a minimalist pastel-colored room. The composition uses the rule of thirds, with soft studio lighting from the side creating gentle shadows. The focus is sharp on the plushie, with a shallow depth of field blurring the background.',
        descriptors: {
            photorealism: 70,
            futurism: 0,
            serenity: 80,
            motion: 10,
            mystery: 0,
            vibrancy: 40,
            floating: 5,
            intricacy: 30,
        },
    },
    {
        id: 'atmosphere',
        title: 'Atmospheric Elements',
        description: 'See how specifying lighting details, mood elements, and atmospheric qualities can produce images that genuinely stir emotions.',
        imagePlaceholderColor: 'bg-gradient-to-br from-indigo-500 to-purple-500',
        prompt: 'A tiny, intricate capsule toy diorama of a rainy street at night. Neon signs reflect off the wet pavement. Beams of light from street lamps cut through the dense fog. The mood is melancholic yet peaceful. Droplets of rain cling to the transparent capsule shell.',
        descriptors: {
            photorealism: 85,
            futurism: 40,
            serenity: 60,
            motion: 20,
            mystery: 75,
            vibrancy: 60,
            floating: 15,
            intricacy: 80,
        },
    },
    {
        id: 'style',
        title: 'Artistic Style',
        description: 'Elevate your prompts by defining a clear artistic style, from surrealism to cyberpunk.',
        imagePlaceholderColor: 'bg-gradient-to-br from-teal-500 to-cyan-400',
        prompt: 'A cyberpunk city skyline in the style of vaporwave art. Geometric shapes and classical statues are integrated into the architecture. The color palette is dominated by pink, cyan, and purple neon glows. A retro sun with grid lines hangs in the sky.',
        descriptors: {
            photorealism: 40,
            futurism: 90,
            serenity: 20,
            motion: 60,
            mystery: 50,
            vibrancy: 95,
            floating: 40,
            intricacy: 70,
        },
    }
];