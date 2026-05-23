import {
  Program,
  Feature,
  TransformationItem,
  PricingPlan,
  Trainer,
  ScheduleDay,
  Review,
  GalleryItem,
  BlogPost,
  FAQItem
} from "./types";

export const PROGRAMS: Program[] = [
  {
    id: "prog-1",
    name: "Strength Training",
    description: "Develop structural power and absolute liftoff with heavy plate-loaded setups, Olympic platforms, squat cages, and professional bench rigs.",
    iconName: "Dumbbell",
    benefits: ["Build bone density & joint safety", "Increase absolute lifting power", "Optimize neuromuscular recruitment"],
    intensity: "High"
  },
  {
    id: "prog-2",
    name: "Weight Loss Programs",
    description: "Science-based customized calorie-deficit protocols paired with high-burn anaerobic and aerobic cycles to speed up your metabolic rate.",
    iconName: "TrendingDown",
    benefits: ["Target visceral & stubborn belly fat", "Sustain daily physical energy", "Preserve precious lean muscle mass"],
    intensity: "High"
  },
  {
    id: "prog-3",
    name: "Muscle Building",
    description: "Tailor-made relative hypertrophy splits, high volume loading schedules, isolated mechanical vectors, and optimized rest intervals.",
    iconName: "Flame",
    benefits: ["Accelerate muscle protein synthesis", "Sculpt powerful symmetric shapes", "Custom macronutrient backing guides"],
    intensity: "Pro"
  },
  {
    id: "prog-4",
    name: "Personal Training",
    description: "Premium one-on-one custom guidance from internationally certified fitness specialists, featuring strict form audits and constant motivation.",
    iconName: "UserCheck",
    benefits: ["100% personalized physical attention", "Fast-tracked safe goal achievement", "Postural correction & rehab tracking"],
    intensity: "All Levels"
  },
  {
    id: "prog-5",
    name: "Functional Training",
    description: "Train for peak daily physical efficiency utilizing bumper plates, TRX suspension rigs, medicine slam-balls, and dynamic kettlebells.",
    iconName: "Maximize",
    benefits: ["Elevate spatial balance and coordination", "Build reliable full-body kinetic strength", "Develop durable athletic resistance"],
    intensity: "Moderate"
  },
  {
    id: "prog-6",
    name: "Cardio Workouts",
    description: "Targeted fat-shredding zones utilizing modern air assault bikes, curved motorless treadmills, stairmasters, and fluid water-rowers.",
    iconName: "Activity",
    benefits: ["Enhance aerobic VO2 Max thresholds", "Accelerate active muscular recovery", "Promote high deep sleep score"],
    intensity: "Moderate"
  },
  {
    id: "prog-7",
    name: "CrossFit Training",
    description: "Challenging Workout of the Day (WOD) schedules, combining gymnastic skills, explosive Olympic lifting, and active structural endurance.",
    iconName: "ShieldAlert",
    benefits: ["Develop raw athletic versatility", "High metabolic conditioning index", "Exciting active community leaderboards"],
    intensity: "Pro"
  },
  {
    id: "prog-8",
    name: "HIIT Sessions",
    description: "Intense Tabata-style intervals pushing heart rates up to 90% peak capacity with minimal recovery vectors, ensuring hours of afterburn.",
    iconName: "Zap",
    benefits: ["Burn massive calories under 45 minutes", "Enhance anaerobic cardiac limit", "Post-workout elevated metabolic burn"],
    intensity: "High"
  },
  {
    id: "prog-9",
    name: "Women’s Fitness",
    description: "Postural balance, kinetic alignment, core strengthening, and lower-limb toning tailored around feminine ergonomics.",
    iconName: "Sparkles",
    benefits: ["Safe, supportive workout environment", "Focus on core, hips, and stabilizing muscles", "Adaptive hormonal recovery guidance"],
    intensity: "All Levels"
  },
  {
    id: "prog-10",
    name: "Nutrition Guidance",
    description: "Deep-dive basal metabolic calculation (BMR), active macro allocations (carbs, proteins, lipids), hydration guidelines, and grocery checklists.",
    iconName: "Apple",
    benefits: ["Sustainable meal strategies", "Avoid crash dieting blockages", "Weekly physical metric evaluations"],
    intensity: "All Levels"
  },
  {
    id: "prog-11",
    name: "Body Transformation",
    description: "Our hallmark intensive multi-phase packages combining strength, HIIT, strict dieting, and physical checkups to morph your lifestyle.",
    iconName: "TrendingUp",
    benefits: ["Before/after photo accountability", "Drastic reduction in body fat index", "Double baseline muscular performance"],
    intensity: "Pro"
  },
  {
    id: "prog-12",
    name: "Group Workout Classes",
    description: "High-adrenaline group sessions full of motivating music, friendly partner-challenges, circuit drill tracks, and intense team spirit.",
    iconName: "Users",
    benefits: ["Boost workout consistency & drive", "Guidance from expert class leaders", "Friendly, energetic local vibe"],
    intensity: "All Levels"
  }
];

export const FEATURES: Feature[] = [
  {
    id: "feat-1",
    title: "Certified Elite Trainers",
    description: "Train under premium fitness professionals certified by international boards (ACSM, Gold's Gym Academy, K11) with proven transformation portfolios.",
    iconName: "Award"
  },
  {
    id: "feat-2",
    title: "Modern Premium Equipment",
    description: "Imported plate-loaded machines, Olympic grade barbells, safe-locking smith machines, power cages, and specialized isolated cable stations.",
    iconName: "ShieldAlert" // Maps to structural shield or setup
  },
  {
    id: "feat-3",
    title: "Personalized Progression Loops",
    description: "We don't do generic charts. Get tailored workout blueprints engineered precisely around your height, weight, daily macros, and lifestyle limitations.",
    iconName: "TrendingUp"
  },
  {
    id: "feat-4",
    title: "Motivating Luxury Environment",
    description: "Featuring professional ventilation systems, high-energy surround sound systems, sleek neon red & electric blue lighting, and spacious aesthetic workout zones.",
    iconName: "Sparkles"
  },
  {
    id: "feat-5",
    title: "Flexible Membership Tiers",
    description: "No hidden registration fee or lock-in pressure. Select from flat-rate monthly, quarterly, or ultimate-value annual fitness and training structures.",
    iconName: "Layers"
  },
  {
    id: "feat-6",
    title: "Spacious Dedicated Zones",
    description: "Organized demarcated setups for heavy powerlifting, dumbells up to 50kg, multiple cable frames, turf track, cardio deck, and isolated stretch space.",
    iconName: "Maximize"
  }
];

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "trans-1",
    name: "Parth Patel",
    age: 26,
    highlight: "-22kg Fat Melted",
    achievement: "Body Fat dropped from 31% to 12% in 6 months",
    beforeImg: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400", // Workout before/stretch theme
    afterImg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400", // After shredded kettlebell session
    duration: "6 Months",
    category: "Weight Loss",
    story: "Parth came to Revolution Fitness with chronic back pain and high cholesterol. Through daily calorie-specific adjustments and personalized weight routines under Coach Vikram, he not only shredded 22kg but developed a powerful aesthetic physique."
  },
  {
    id: "trans-2",
    name: "Sneha Shah",
    age: 29,
    highlight: "+6kg Lean Muscle",
    achievement: "Built phenomenal core & athletic tone in 4 months",
    beforeImg: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=400", // Simple yoga fitness representation
    afterImg: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=400", // Solid functional pose
    duration: "4 Months",
    category: "Muscle Gain",
    story: "Sneha wanted to transition away from crash dieting. She started heavy loading and structure HIIT sessions. She gained sheer structural energy, athletic agility, and perfectly lean muscle mass."
  },
  {
    id: "trans-3",
    name: "Rahul Amin",
    age: 33,
    highlight: "Ultimate Overhaul",
    achievement: "Shredded belly fat and doubled deadlift capacity to 180kg",
    beforeImg: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=400", // Tired weightlifting entry
    afterImg: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=400", // Strong fitness profile pose
    duration: "5 Months",
    category: "General Fitness",
    story: "Rahul wanted dynamic physical conditioning for corporate wellness. We built progressive strength cycles. He is now pain-free and stronger than ever, proving the magic of proper programming."
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "price-1",
    name: "Starter Monthly",
    price: "₹1,499",
    duration: "month",
    tagline: "Test the waters and begin your fitness revolution",
    features: [
      "Full access to strength & cardio zones",
      "Complimentary gym induction & posture assessment",
      "Locker & premium shower access",
      "General dietary advice checklist",
      "Open gym timing (6:00 AM - 10:00 PM)"
    ],
    accentColor: "gray"
  },
  {
    id: "price-2",
    name: "Progressive Quarterly",
    price: "₹3,799",
    duration: "3 months",
    tagline: "Perfect timeline for visible metabolic changes",
    savings: "Save 15% vs Monthly",
    features: [
      "All Starter Monthly benefits included",
      "1x Personal trainer blueprinting session",
      "Custom body composition analysis (InBody match)",
      "Valkyrie HIIT and CrossFit session entries",
      "Ongoing workout progress tracking card"
    ],
    isPopular: true,
    accentColor: "red"
  },
  {
    id: "price-3",
    name: "Ultimate Annual Elite",
    price: "₹11,999",
    duration: "year",
    tagline: "Total lifestyle transformation at our best absolute rate",
    savings: "Save 33% (Only ₹999/month)",
    features: [
      "Unrestricted 365-day access",
      "3x Full-depth Personal Trainer sessions",
      "Continuous nutrition plan adjustments",
      "Access to all specialized group workout clinics",
      "Premium Revolution Gym Hoodie / Shaker Bottle",
      "Freeze membership option for up to 30 days"
    ],
    accentColor: "blue"
  },
  {
    id: "price-4",
    name: "Personal Coaching VIP",
    price: "₹6,999",
    duration: "month",
    tagline: "Dedicated 1-on-1 premium coaching for accelerated results",
    features: [
      "Daily personal 1-to-1 workout supervision",
      "Strict macronutrient calculation and constant meal audits",
      "Bi-weekly fat caliper & muscle metrics reporting",
      "Core stability, posture fix, and strength peaking cycles",
      "Direct 24/7 WhatsApp query helpline with Coach"
    ],
    accentColor: "blue"
  },
  {
    id: "price-5",
    name: "Premium Transformation Plan",
    price: "₹14,999",
    duration: "3 months",
    tagline: "Uncompromised 90-day physical rebuild framework",
    savings: "Best value transformation program",
    features: [
      "All Personal Coaching VIP perks included",
      "Full 90-day physical blueprint & before/after tracking",
      "Dedicated medical standard health panels matching",
      "Supplements protocol advice & grocery delivery list",
      "Post-program sustainment plan for lifelong fitness"
    ],
    accentColor: "red"
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: "coach-1",
    name: "Coach Vikram Rathod",
    role: "Head Strength Coach & Transformation Expert",
    specialties: ["Powerlifting", "Competitive Bodybuilding", "Heavy Strength Feats"],
    certifications: ["K11 Certified Master Trainer", "IPF Certified Powerlifting Coach", "CPR/AED Certified"],
    experience: "9+ Years Personal Training",
    imgUrl: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=400",
    quote: "Excuses don't build muscle. Action does. Show up and respect the process."
  },
  {
    id: "coach-2",
    name: "Coach Snehal Patel",
    role: "HIIT Specialist & Functional Fitness Expert",
    specialties: ["Fat Loss", "CrossFit Conditioning", "Kettlebell Drills"],
    certifications: ["Gold's Gym Academy (GGA) Certified", "Functional Training Expert (ACSM)"],
    experience: "6+ Years Specialized Coach",
    imgUrl: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=400",
    quote: "A fitness transformation is 80% mental. If your mind is ready, your body will follow."
  },
  {
    id: "coach-3",
    name: "Coach Devendra Rajput",
    role: "Athletic Conditioning & Muscle Gaining Coach",
    specialties: ["Hypertrophy Splits", "Calisthenics", "Postural Rehabilitation"],
    certifications: ["ACE Personal Trainer Certification", "Nutrition & Metabolism Specialist Certification"],
    experience: "7+ Years Athletic Coach",
    imgUrl: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400",
    quote: "Train like an athlete, eat like a nutritionist, sleep like a baby, grow like a beast."
  }
];

export const SCHEDULE: ScheduleDay[] = [
  {
    day: "Monday / Wednesday / Friday",
    events: [
      { id: "e-1", time: "06:30 AM - 07:30 AM", activity: "High-Calorie Morning HIIT", trainer: "Coach Snehal", intensity: "High", duration: "60 Mins" },
      { id: "e-2", time: "08:00 AM - 09:00 AM", activity: "Power Squats & Strength Peaking", trainer: "Coach Vikram", intensity: "High", duration: "60 Mins" },
      { id: "e-3", time: "11:00 AM - 12:00 PM", activity: "Mobility & Posture Alignment", trainer: "Coach Devendra", intensity: "Low", duration: "60 Mins" },
      { id: "e-4", time: "05:30 PM - 06:30 PM", activity: "Fat Loss Circuit Training", trainer: "Coach Snehal", intensity: "Medium", duration: "60 Mins" },
      { id: "e-5", time: "07:00 PM - 08:30 PM", activity: "Elite Olympic Weightlifting", trainer: "Coach Vikram", intensity: "High", duration: "90 Mins" },
      { id: "e-6", time: "08:30 PM - 09:30 PM", activity: "Core Shred & Kickboxing", trainer: "Coach Devendra", intensity: "High", duration: "60 Mins" }
    ]
  },
  {
    day: "Tuesday / Thursday / Saturday",
    events: [
      { id: "e-7", time: "06:30 AM - 07:30 AM", activity: "Metabolic Conditioning (MetCon)", trainer: "Coach Snehal", intensity: "High", duration: "60 Mins" },
      { id: "e-8", time: "08:30 AM - 09:30 AM", activity: "Hypertrophy Upper Body Split", trainer: "Coach Devendra", intensity: "Medium", duration: "60 Mins" },
      { id: "e-9", time: "04:30 PM - 05:30 PM", activity: "Glutes & Lower Body Focus", trainer: "Coach Snehal", intensity: "Medium", duration: "60 Mins" },
      { id: "e-10", time: "06:00 PM - 07:00 PM", activity: "Hardcore CrossFit Conditioning", trainer: "Coach Vikram", intensity: "High", duration: "60 Mins" },
      { id: "e-11", time: "07:30 PM - 08:30 PM", activity: "Powerlifting Clean & Jerk", trainer: "Coach Vikram", intensity: "High", duration: "60 Mins" },
      { id: "e-12", time: "08:45 PM - 09:30 PM", activity: "Cardio Assault & Dynamic Stretch", trainer: "Coach Devendra", intensity: "Medium", duration: "45 Mins" }
    ]
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Meet Ghelani",
    rating: 5,
    date: "1 month ago",
    text: "Honestly, the best gym in Harni-Warasiya Ring Road area. Equipment is absolutely premium, especially the plate-loaded mechanical pull devices. Coach Vikram is amazing, guided me down to 14% body fat with absolute science.",
    achievement: "Lost 14kg & improved posture",
    avatarSeed: "meet"
  },
  {
    id: "rev-2",
    name: "Priyal Shah",
    rating: 5,
    date: "3 weeks ago",
    text: "Revolution Fitness has a magical vibe. The electric lighting and powerful music keep your blood pumping. Appreciate that dumbbells go up to 50 kg and there is plenty of space for a hardcore workout without feeling overcrowded. Best gym in Vadodara!",
    achievement: "Increased back squats to 100kg",
    avatarSeed: "priyal"
  },
  {
    id: "rev-3",
    name: "Hardik Patel",
    rating: 5,
    date: "2 months ago",
    text: "Clean environment, excellent central location above Prayosha Square. Dynamic trainers who don't force unnecessary fat-burners on you but guide actual clean nutrition. The 4.4 rating is highly deserved, my friends have also joined now.",
    achievement: "Transformed muscle mass (+5kg)",
    avatarSeed: "hardik"
  },
  {
    id: "rev-4",
    name: "Aarti Dave",
    rating: 5,
    date: "2 weeks ago",
    text: "The special HIIT sessions arranged daily are wonderful. As a woman, safe training and focus is important, Snehal madam coordinates perfect form. Highly recommend the quarterly or annual membership because it is extremely cost-effective.",
    achievement: "Shredded body fat by 8% in 3 months",
    avatarSeed: "aarti"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    category: "Equipments",
    title: "Heavy Plate Steel Barbells",
    imgUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800"
  },
  {
    id: "gal-2",
    category: "Gym Floor",
    title: "Premium Matte Black Rack Setup",
    imgUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800"
  },
  {
    id: "gal-3",
    category: "Strength",
    title: "Power Lifter Bench Platform",
    imgUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800"
  },
  {
    id: "gal-4",
    category: "Cardio",
    title: "High Performance Assault Treadmill Deck",
    imgUrl: "https://images.unsplash.com/photo-1578762560072-1590d2c496c8?q=80&w=800"
  },
  {
    id: "gal-5",
    category: "Clients",
    title: "Intense Heavy Kettlebell Swings",
    imgUrl: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?q=80&w=800"
  },
  {
    id: "gal-6",
    category: "Strength",
    title: "Olympic Barbell Squat Cage",
    imgUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Hypertrophy Blueprint: 3 Secrets to Building Sustainable Lean Mass",
    category: "Muscle Building",
    readTime: "4 min read",
    imgUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600",
    summary: "Discover the exact training frequency, progressive overload strategies, and sleep metrics required to force muscle growth without injuring your joints.",
    content: "Building muscle requires more than blindly picking up heavy weights. To achieve continuous sarcoplasmic and myofibrillar hypertrophy, you need: 1. Progressive overload (increasing total weight volume by 2-5% weekly), 2. Adequate mechanical tension near concentric failure, and 3. Mindful protein syntheses (approx 1.8g to 2.2g of protein per kg of body weight). Resting 48-72 hours between active muscle groups ensures maximum testosterone and growth hormone responses.",
    date: "May 12, 2026"
  },
  {
    id: "blog-2",
    title: "Cracking the Metabolic Resistance: Why Your Diet is Failing Your Workouts",
    category: "Nutrition Tips",
    readTime: "5 min read",
    imgUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=600",
    summary: "Find out why heavy cardio with zero calorie planning triggers storage reflexes, and how calculating real basal metabolic rates changes the weight loss game.",
    content: "Crash dieting downregulates your thyroid output and triggers safe-mode fat storage mechanisms. To drop fat permanently, keep caloric deficits modest (no more than 300 to 500 kcal under TDEE), prioritize lifting heavy to maintain structural muscle, and drink 4+ liters of pure water daily. Vadodara's hot summers require replenishing key electrolytes (Sodium, Magnesium, and Potassium) to avoid fatigue during heavy sets.",
    date: "April 28, 2026"
  },
  {
    id: "blog-3",
    title: "The Ultimate Guide to Deadlifts: Avoid Back Injuries and Peak Your Lift",
    category: "Pro Technique",
    readTime: "3 min read",
    imgUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600",
    summary: "Master the mechanics of spinal bracing, hip hinge activation, lat compression, and leg-drive sequencing to instantly boost your deadlift safely.",
    content: "The common mistake occurs when lifters treat the deadlift as a pure lower-back pull. In reality, it is a unified push-pull movement. Pull the slack out of the barbell first, engage your latissimus dorsi by rolling your shoulders down, and initiate the lifting sequence by pushing your feet into the platform, keeping the bar touching your shins throughout.",
    date: "March 15, 2026"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you offer free trial sessions for new joiners?",
    answer: "Yes, absolutely! We offer a 1-day free premium trial pass. This includes full restricted access to the strength zone, cardio deck, and a brief fitness baseline screening under our duty trainer."
  },
  {
    question: "Are certified personal fitness trainers available?",
    answer: "Yes, we have international-grade elite physical coaches certified with ACE, GGA, and K11. They design custom workout, safety, and dieting loops and hold you strictly accountable to your goal."
  },
  {
    question: "What equipment are available on the gym floor?",
    answer: "We represent elite multi-angle smith machines, professional plate-loaded back/chest frames, linear leg presses, cable crossovers, 6 dual squat platforms, heavy dumbells up to 50kg, and continuous cardio decks including spin bikes and assault treadmills."
  },
  {
    question: "Is structured nutrition coaching included in the memberships?",
    answer: "General meal prep checklists and macro outlines are included in our Quarterly and Annual packages. For detailed daily macro audits and personalized medical-grade dieting schedules, our Personal Coaching VIP package is highly recommended."
  },
  {
    question: "What are the timings of Revolution Fitness?",
    answer: "We are open Monday to Saturday from 6:00 AM to 10:00 PM. Sundays are reserved for complete deep muscle relaxation and sanitization. Timing calendars for specific workouts can be checked in our interactive schedule."
  }
];
