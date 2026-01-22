import { Blog } from '@/types/blog';

export const sampleBlogs: Blog[] = [
  {
    id: '1',
    title: 'The Art of Mindful Living in a Digital Age',
    excerpt: 'Discover how to find balance and presence in our constantly connected world. Learn practical techniques for digital detox and mindful technology use.',
    content: `In today's hyperconnected world, finding moments of peace and presence has become increasingly challenging. The constant buzz of notifications, the endless scroll of social media, and the pressure to always be available have fundamentally changed how we experience our daily lives.

Yet, there's a growing movement of people who are reclaiming their attention and finding new ways to live mindfully alongside technology. This isn't about rejecting the digital world entirely—it's about creating a healthier relationship with our devices and online presence.

The key lies in intentional use. Before picking up your phone, ask yourself: What am I looking for? This simple question can transform mindless scrolling into purposeful engagement. Set boundaries that work for your lifestyle—perhaps no phones during meals, or a digital sunset an hour before bed.

Remember, technology should serve us, not the other way around. By making small, conscious choices each day, we can harness the benefits of our digital tools while preserving the mental space we need to thrive.`,
    author: 'Sarah Mitchell',
    category: 'Lifestyle',
    imageUrl: '',
    createdAt: new Date('2024-01-15'),
    isFeatured: true,
    readTime: 6
  },
  {
    id: '2',
    title: 'Building Scalable Systems: Lessons from the Trenches',
    excerpt: 'Real-world insights from scaling applications to millions of users. Architecture patterns and common pitfalls to avoid.',
    content: `Scaling a system from hundreds to millions of users is one of the most challenging yet rewarding experiences in software engineering. Through years of building and maintaining large-scale applications, I've gathered insights that I wish I had known from the start.

The first lesson is simple but often overlooked: measure before you optimize. Without proper observability, you're essentially flying blind. Invest in comprehensive logging, metrics, and tracing from day one.

Second, embrace eventual consistency where possible. Not every operation needs to be immediately consistent, and accepting this can dramatically improve your system's resilience and performance.

Finally, design for failure. Every external service will fail, every database will have issues, and every network will experience problems. Build systems that gracefully degrade rather than catastrophically fail.`,
    author: 'David Chen',
    category: 'Technology',
    imageUrl: '',
    createdAt: new Date('2024-01-12'),
    isFeatured: false,
    readTime: 8
  },
  {
    id: '3',
    title: 'Hidden Gems: Exploring the Amalfi Coast',
    excerpt: 'Beyond the tourist spots lies a world of authentic Italian culture, breathtaking views, and unforgettable experiences.',
    content: `The Amalfi Coast needs no introduction—its dramatic cliffs, pastel villages, and azure waters have captivated travelers for centuries. But beyond the crowded streets of Positano lies a different Italy, one that rewards the curious explorer with authentic experiences and hidden treasures.

Start early. The coast transforms at dawn when fishermen return with their catch and locals enjoy their morning espresso in peace. Walk the Path of the Gods before the crowds arrive, and you'll understand why this trail earned its celestial name.

Venture to lesser-known villages like Atrani, the smallest municipality in southern Italy, where life moves at a gentler pace. Here, you'll find family-run trattorias serving recipes passed down through generations and beaches without the umbrella-to-umbrella crowds.

The secret to the Amalfi Coast isn't finding the perfect Instagram spot—it's allowing yourself to get wonderfully, deliciously lost.`,
    author: 'Elena Rossi',
    category: 'Travel',
    imageUrl: '',
    createdAt: new Date('2024-01-10'),
    isFeatured: false,
    readTime: 5
  },
  {
    id: '4',
    title: 'The Future of Design Systems',
    excerpt: 'How modern design systems are evolving to meet the demands of complex, multi-platform product ecosystems.',
    content: `Design systems have evolved from simple style guides to sophisticated ecosystems that power entire product suites. As our digital products grow more complex and span more platforms, the way we think about design systems must evolve as well.

The next generation of design systems will be token-first, with design decisions expressed as semantic values that can be transformed for any platform or context. They'll be more dynamic, adapting to user preferences, accessibility needs, and brand variations in real-time.

We're also seeing a shift toward more collaborative systems where designers and developers work in the same tools, speaking the same language. The gap between design and implementation is closing, leading to faster iterations and more consistent products.

The future is exciting, and those who master the art of building and scaling design systems will be at the forefront of digital product development.`,
    author: 'Marcus Johnson',
    category: 'Design',
    imageUrl: '',
    createdAt: new Date('2024-01-08'),
    isFeatured: false,
    readTime: 7
  },
  {
    id: '5',
    title: 'Startup Lessons: From Zero to Series A',
    excerpt: 'A founder shares the raw, unfiltered journey of building a company from scratch to raising significant funding.',
    content: `Three years ago, I quit my comfortable tech job to build something of my own. Today, we just closed our Series A. Here's what I wish someone had told me at the start.

First, the emotional rollercoaster is real. One day you're on top of the world, the next you're questioning every decision. Build a support network of fellow founders who understand—this journey is too hard to do alone.

Second, focus is everything. We wasted our first year chasing too many ideas. When we finally committed to one problem and one customer segment, everything clicked. Saying no is the hardest but most important skill a founder can develop.

Third, hire slowly and fire quickly. Your early team will define your culture forever. Each person you add to a small team has an outsized impact, so choose wisely and don't let poor fits linger.

The journey continues, but these lessons have been worth every sleepless night.`,
    author: 'Amanda Park',
    category: 'Business',
    imageUrl: '',
    createdAt: new Date('2024-01-05'),
    isFeatured: false,
    readTime: 6
  },
  {
    id: '6',
    title: 'Mastering the Art of Fermentation',
    excerpt: 'From sourdough to kombucha, unlock the ancient techniques of fermentation for modern kitchens.',
    content: `Fermentation is one of humanity's oldest food preservation techniques, and it's experiencing a remarkable renaissance in modern kitchens. There's something magical about harnessing invisible microorganisms to transform simple ingredients into complex, flavorful foods.

Start with something simple like sauerkraut. All you need is cabbage, salt, and patience. The process teaches you the fundamentals: creating an anaerobic environment, managing salt concentration, and trusting the beneficial bacteria to do their work.

From there, expand to other vegetables, then perhaps try your hand at kombucha or kefir. Each ferment teaches you something new about the relationship between time, temperature, and taste.

The beauty of fermentation is that it connects us to generations of food makers before us while producing foods that are genuinely good for our gut health. It's a practice that rewards patience and attention—qualities that are increasingly rare in our instant-gratification world.`,
    author: 'James Oliver',
    category: 'Food',
    imageUrl: '',
    createdAt: new Date('2024-01-02'),
    isFeatured: false,
    readTime: 5
  }
];
