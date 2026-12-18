// Temporary mock data to simulate MongoDB responses
export const projects = [
  {
    slug: 'neon-city-chase',
    title: 'Neon City Chase',
    category: 'VFX',
    shortDescription: 'High-speed cyberpunk chase sequence.',
    description: 'A fully CG environment with real-time lighting and complex particle simulations for a high-octane chase scene.',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&q=80',
      'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=1200&q=80'
    ],
    technologies: ['Blender', 'Houdini', 'Nuke'],
    client: 'Cyber Studios',
    completionDate: '2024-08-15',
    isFeatured: true
  },
  {
    slug: 'dragon-awakening',
    title: 'Dragon Awakening',
    category: '3D Animation',
    shortDescription: 'Creature animation and rigging.',
    description: 'Full character pipeline from concept art to final render, including muscle simulation and feather dynamics.',
    thumbnail: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&q=80',
    gallery: ['https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=1200&q=80'],
    technologies: ['Maya', 'ZBrush', 'Arnold'],
    client: 'Fantasy Films',
    completionDate: '2024-06-10',
    isFeatured: true
  },
  {
    slug: 'brand-launch-reel',
    title: 'Brand Launch Reel',
    category: 'Motion Graphics',
    shortDescription: 'Dynamic typography and 3D product reveal.',
    description: 'A 60-second promotional video featuring kinetic typography and photorealistic product rendering.',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    gallery: ['https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80'],
    technologies: ['After Effects', 'Cinema 4D', 'Octane'],
    client: 'TechCorp',
    completionDate: '2024-09-01',
    isFeatured: false
  },
  {
    slug: 'mystic-forest',
    title: 'Mystic Forest',
    category: 'CGI Environments',
    shortDescription: 'Procedural environment generation.',
    description: 'A fully procedural forest environment with volumetric fog and dynamic weather systems.',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80',
    gallery: ['https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80'],
    technologies: ['Unreal Engine 5', 'Houdini', 'Substance Painter'],
    client: 'GameDev Inc',
    completionDate: '2024-07-20',
    isFeatured: true
  }
];

export const services = [
  {
    slug: '3d-animation',
    name: '3D Animation',
    shortDescription: 'Full character and creature animation pipelines.',
    fullDescription: 'We bring characters to life with industry-standard rigging, animation, and rendering pipelines. From stylized to photorealistic.',
    icon: 'Box',
    benefits: ['High-fidelity character animation', 'Complex creature rigs', 'Physics-based simulations'],
    workflow: [
      { step: 1, title: 'Concept & Storyboard', description: 'Visualizing the narrative.' },
      { step: 2, title: 'Modeling & Rigging', description: 'Building the digital assets.' },
      { step: 3, title: 'Animation & Lighting', description: 'Breathing life into the scene.' },
      { step: 4, title: 'Rendering & Compositing', description: 'Final polish and delivery.' }
    ]
  },
  {
    slug: 'vfx-compositing',
    name: 'VFX Compositing',
    shortDescription: 'Photoreal integration and effects for film & ads.',
    fullDescription: 'Seamless integration of CGI elements into live-action footage. We handle everything from green screen keying to complex particle effects.',
    icon: 'Sparkles',
    benefits: ['Invisible VFX', 'Destruction simulations', 'Digital makeup & environments'],
    workflow: [
      { step: 1, title: 'Plate Analysis', description: 'Understanding the live footage.' },
      { step: 2, title: 'Tracking & Matchmove', description: 'Aligning CG with camera movement.' },
      { step: 3, title: 'FX Simulation', description: 'Creating fire, smoke, water, etc.' },
      { step: 4, title: 'Compositing', description: 'Blending all layers seamlessly.' }
    ]
  },
  {
    slug: 'film-editing',
    name: 'Film Editing',
    shortDescription: 'Narrative-driven editing with cinematic rhythm.',
    fullDescription: 'We craft compelling narratives through precise cuts, color grading, and sound design. Our editing style enhances the emotional core of your story.',
    icon: 'Film',
    benefits: ['Narrative pacing', 'Color grading', 'Sound design integration'],
    workflow: [
      { step: 1, title: 'Rough Cut', description: 'Assembling the story structure.' },
      { step: 2, title: 'Fine Cut', description: 'Refining timing and transitions.' },
      { step: 3, title: 'Color & Sound', description: 'Adding the final cinematic polish.' }
    ]
  },
  {
    slug: 'motion-design',
    name: 'Motion Design',
    shortDescription: 'Dynamic graphics, titles, and brand animation.',
    fullDescription: 'Eye-catching motion graphics for commercials, title sequences, and social media. We make brands move.',
    icon: 'Wand2',
    benefits: ['Logo animation', 'Kinetic typography', 'Explainer videos'],
    workflow: [
      { step: 1, title: 'Style Frames', description: 'Designing the visual look.' },
      { step: 2, title: 'Animation', description: 'Bringing the designs to life.' },
      { step: 3, title: 'Delivery', description: 'Exporting in all required formats.' }
    ]
  }
];

export const siteSettings = {
  about: {
    vision: 'To be the leading creative studio in digital visual storytelling, pushing the boundaries of what is possible in animation and VFX.',
    mission: 'To empower brands and filmmakers with cutting-edge visual solutions that captivate audiences and elevate narratives.',
    process: [
      { title: 'Discovery', desc: 'Understanding your vision and goals.' },
      { title: 'Concept', desc: 'Developing the creative direction.' },
      { title: 'Production', desc: 'Executing the technical and artistic work.' },
      { title: 'Delivery', desc: 'Final review and asset handover.' }
    ],
    tools: ['Blender', 'Maya', 'Houdini', 'Nuke', 'After Effects', 'Unreal Engine', 'ZBrush', 'Substance Painter']
  },
  showreel: {
    title: 'Manoj Visuals Showreel 2024',
    description: 'A compilation of our best work from the past year, showcasing our capabilities in 3D animation, VFX, and motion design.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Placeholder YouTube embed
  }
};