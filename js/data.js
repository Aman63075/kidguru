/**
 * Kidguru Store Data - Complete Educational Taxonomy & Products
 * Formats: Instant Printable PDF & Printed Spiral Books
 * Indian Early Childhood Education (NEP 2020 & NIPUN Bharat FLN Aligned)
 */

const WHATSAPP_CONFIG = {
  phoneNumber: "9120823748",
  defaultGreeting: "Hello Kidguru! 👋",
  businessName: "Kidguru Learning"
};

const TAXONOMY = {
  classes: [
    { id: "all", label: "All Classes", icon: "🎒" },
    { id: "Play Group", label: "Play Group", ageHint: "2–3 yrs" },
    { id: "Nursery", label: "Nursery", ageHint: "3–4 yrs" },
    { id: "LKG", label: "LKG", ageHint: "4–5 yrs" },
    { id: "UKG", label: "UKG", ageHint: "5–6 yrs" },
    { id: "Class 1", label: "Class 1", ageHint: "6–7 yrs" },
    { id: "Class 2", label: "Class 2", ageHint: "7+ yrs" }
  ],
  ages: [
    { id: "all", label: "All Ages", icon: "👶" },
    { id: "2–3 Years", label: "2–3 Years", focus: "Lines, Shapes & Matching" },
    { id: "3–4 Years", label: "3–4 Years", focus: "A-Z, अ-ज्ञ, Numbers & Colouring" },
    { id: "4–5 Years", label: "4–5 Years", focus: "Phonics, Writing & Basic Maths" },
    { id: "5–6 Years", label: "5–6 Years", focus: "Reading, Addition & Subtraction" },
    { id: "6–7 Years", label: "6–7 Years", focus: "Class 1–2 Level Practice" },
    { id: "7+ Years", label: "7+ Years", focus: "Class-Specific Mastery" }
  ],
  subjects: [
    { id: "all", label: "All Subjects", icon: "📚" },
    { id: "Hindi", label: "Hindi (हिंदी)", icon: "अ", badge: "Bilingual" },
    { id: "English", label: "English & Phonics", icon: "🔤", badge: "Reading" },
    { id: "Maths", label: "Maths & Numbers", icon: "🔢", badge: "Numeracy" },
    { id: "EVS / GK", label: "EVS & GK", icon: "🌱", badge: "Discovery" },
    { id: "Art & Activity", label: "Art & Brain Puzzles", icon: "🎨", badge: "Creativity" },
    { id: "Rhymes & Poems", label: "Rhymes & Poems", icon: "🎵", badge: "Music & Action" }
  ],
  formats: [
    { id: "all", label: "All Formats", icon: "⚡" },
    { id: "PDF Download", label: "Instant Printable PDF", icon: "📥" },
    { id: "Printed Book", label: "Printed Spiral Books", icon: "📦" }
  ]
};

const PRODUCTS = [
  // 1. FREE STARTER PACK (Lead Magnet)
  {
    id: "free-starter-20",
    name: "Free Starter Pack — 20 Worksheets",
    price: 0,
    originalPrice: 99,
    sheets: "20 Worksheets",
    format: "PDF Download",
    classes: ["Play Group", "Nursery", "LKG"],
    ages: ["2–3 Years", "3–4 Years"],
    subjects: ["English", "Hindi", "Maths", "Art & Activity"],
    tag: "100% FREE",
    badgeType: "free",
    rating: 4.9,
    reviewsCount: 342,
    emoji: "🎁",
    tint: "#e8f8ff",
    shortDesc: "Experience Kidguru quality with 20 printable worksheets: Strokes, Alphabet, Hindi Swar, and Counting.",
    curriculumSkills: ["Pencil Grip & Control", "Letter Recognition", "Visual Discrimination", "Counting 1 to 5"],
    highlights: [
      "5 Pre-writing Stroke & Line Tracing sheets",
      "5 English Alphabet (A–E) Phonics & Tracing",
      "5 Hindi Swar (अ, आ, इ, ई, उ) Picture Coloring",
      "5 Counting & Dot-to-dot Number Mazes"
    ],
    samplePages: [
      {
        title: "Page 1: Pre-writing Standing & Sleeping Lines",
        type: "tracing",
        badge: "Fine Motor",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">Trace the Rocket Path</text>
          <line x1="20" y1="32" x2="180" y2="32" stroke="#eaeff5" stroke-width="1"/>
          <!-- Rocket to planet line 1 -->
          <circle cx="35" cy="55" r="10" fill="#eef6ff" stroke="#1583d8" stroke-dasharray="2 2"/>
          <text x="35" y="59" font-size="12" text-anchor="middle">🚀</text>
          <path d="M 50 55 L 155 55" stroke="#1583d8" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="170" y="59" font-size="12" text-anchor="middle">🪐</text>
          <!-- Slanting line 2 -->
          <text x="35" y="105" font-size="12" text-anchor="middle">🐝</text>
          <path d="M 50 105 Q 100 80 155 105" stroke="#119a60" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="170" y="109" font-size="12" text-anchor="middle">🌸</text>
          <!-- Zig-zag line 3 -->
          <text x="35" y="155" font-size="12" text-anchor="middle">🚗</text>
          <path d="M 50 155 L 75 140 L 105 165 L 130 140 L 155 155" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 3"/>
          <text x="170" y="159" font-size="12" text-anchor="middle">🏠</text>
          <!-- Star reward -->
          <rect x="25" y="195" width="150" height="28" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="100" y="213" font-size="9" fill="#64748b" text-anchor="middle">Parent Sign: ⭐ ⭐ ⭐ Great Job!</text>
        </svg>`
      },
      {
        title: "Page 2: Letter 'A' Phonics & Apple Tracing",
        type: "phonics",
        badge: "English",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">A is for Apple / æ /</text>
          <line x1="20" y1="32" x2="180" y2="32" stroke="#eaeff5" stroke-width="1"/>
          <text x="55" y="90" font-size="52" font-weight="bold" fill="#0d2352">A</text>
          <text x="145" y="85" font-size="44" text-anchor="middle">🍎</text>
          <text x="145" y="108" font-size="10" fill="#64748b" text-anchor="middle">A-P-P-L-E</text>
          <!-- Guided handwriting lines -->
          <rect x="25" y="130" width="150" height="35" fill="#fcfdfe" stroke="#cbd5e1" stroke-dasharray="1 1"/>
          <line x1="25" y1="142" x2="175" y2="142" stroke="#f43f5e" stroke-width="1"/>
          <line x1="25" y1="153" x2="175" y2="153" stroke="#94a3b8" stroke-dasharray="2 2"/>
          <line x1="25" y1="165" x2="175" y2="165" stroke="#3b82f6" stroke-width="1"/>
          <text x="45" y="162" font-size="24" fill="#cbd5e1" font-family="monospace">A  A  A</text>
          <rect x="25" y="180" width="150" height="42" rx="4" fill="#fffbeb" stroke="#fde68a"/>
          <text x="100" y="205" font-size="10" fill="#92400e" text-anchor="middle">Color all apples with the letter A</text>
        </svg>`
      }
    ]
  },

  // 2. MINI PACKS (₹49 - ₹99 / 50 Sheets)
  {
    id: "mini-abc-50",
    name: "ABC Writing & Letter Tracing Pack",
    price: 49,
    originalPrice: 99,
    sheets: "50 Worksheets",
    format: "PDF Download",
    classes: ["Play Group", "Nursery", "LKG"],
    ages: ["2–3 Years", "3–4 Years", "4–5 Years"],
    subjects: ["English"],
    tag: "₹49 Mini Pack",
    badgeType: "bestseller",
    rating: 4.9,
    reviewsCount: 521,
    emoji: "🔤",
    tint: "#fff6db",
    shortDesc: "Comprehensive 50-sheet pack for Capital (A-Z) and Small (a-z) letters with step-by-step stroke arrows.",
    curriculumSkills: ["Letter Formation", "Upper & Lowercase Pairing", "Phonemic Awareness", "Fine Motor Control"],
    highlights: [
      "26 Capital Letters with directional numbered stroke guides",
      "26 Small Letters handwriting lined worksheets",
      "Letter recognition coloring pictures for each alphabet",
      "Matching capital to lowercase letters & maze activities"
    ],
    samplePages: [
      {
        title: "Stroke Guide Capital Letter B",
        type: "alphabet",
        badge: "English",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">Letter B - Ball & Butterfly</text>
          <text x="50" y="85" font-size="50" font-weight="bold" fill="#1583d8">B</text>
          <text x="140" y="80" font-size="40" text-anchor="middle">🦋</text>
          <!-- Stroke guides -->
          <text x="35" y="48" font-size="9" fill="#ef4444">①↓</text>
          <text x="75" y="58" font-size="9" fill="#ef4444">②↷</text>
          <text x="75" y="80" font-size="9" fill="#ef4444">③↷</text>
          <!-- Grid lines -->
          <line x1="20" y1="110" x2="180" y2="110" stroke="#f43f5e" stroke-width="1"/>
          <line x1="20" y1="124" x2="180" y2="124" stroke="#94a3b8" stroke-dasharray="2 2"/>
          <line x1="20" y1="138" x2="180" y2="138" stroke="#3b82f6" stroke-width="1"/>
          <text x="35" y="135" font-size="20" fill="#94a3b8" font-family="monospace">B  B  B  B</text>
          <line x1="20" y1="160" x2="180" y2="160" stroke="#f43f5e" stroke-width="1"/>
          <line x1="20" y1="174" x2="180" y2="174" stroke="#94a3b8" stroke-dasharray="2 2"/>
          <line x1="20" y1="188" x2="180" y2="188" stroke="#3b82f6" stroke-width="1"/>
          <text x="35" y="185" font-size="20" fill="#cbd5e1" font-family="monospace">b  b  b  b</text>
        </svg>`
      }
    ]
  },
  {
    id: "mini-hindi-swar-vyanjan-50",
    name: "Hindi Swar & Vyanjan Sulekh Pack",
    price: 49,
    originalPrice: 99,
    sheets: "50 Worksheets",
    format: "PDF Download",
    classes: ["Nursery", "LKG", "UKG"],
    ages: ["3–4 Years", "4–5 Years"],
    subjects: ["Hindi"],
    tag: "₹49 Mini Pack",
    badgeType: "hot",
    rating: 4.8,
    reviewsCount: 418,
    emoji: "अ",
    tint: "#fdf0ff",
    shortDesc: "Hindi Swar (अ-अः) and Vyanjan (क-ज्ञ) tracing with authentic Hindi 5-line guides & Indian vocabulary.",
    curriculumSkills: ["Akshar Gyan (अक्षर ज्ञान)", "Hindi Handwriting (सुलेख)", "Shabd-Chitra Mel (शब्द-चित्र मेल)"],
    highlights: [
      "13 Swar practice sheets with pictures (अ से अनार, आ से आम)",
      "36 Vyanjan tracing sheets with directional strokes",
      "Akshar pehchano aur gol ghera lagao (Letter hunt)",
      "Chitra dekhkar sahi akshar likho (Picture to letter matching)"
    ],
    samplePages: [
      {
        title: "अक्षर 'अ' एवं 'आ' सुलेख अभ्यास",
        type: "hindi",
        badge: "Hindi",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">अ से अनार 🍎 | आ से आम 🥭</text>
          <text x="50" y="80" font-size="46" font-weight="bold" fill="#9333ea">अ</text>
          <text x="140" y="80" font-size="42" text-anchor="middle">🥭</text>
          <text x="140" y="100" font-size="11" fill="#64748b" text-anchor="middle">आ से आम</text>
          <!-- 5 line hindi rule -->
          <line x1="20" y1="125" x2="180" y2="125" stroke="#94a3b8" stroke-width="1"/>
          <line x1="20" y1="137" x2="180" y2="137" stroke="#3b82f6" stroke-width="1"/>
          <line x1="20" y1="150" x2="180" y2="150" stroke="#3b82f6" stroke-dasharray="2 2"/>
          <line x1="20" y1="162" x2="180" y2="162" stroke="#3b82f6" stroke-width="1"/>
          <line x1="20" y1="175" x2="180" y2="175" stroke="#94a3b8" stroke-width="1"/>
          <text x="45" y="159" font-size="22" fill="#cbd5e1">अ   अ   आ   आ</text>
        </svg>`
      }
    ]
  },
  {
    id: "mini-numbers-100-50",
    name: "Numbers 1–100 Counting & Math Pack",
    price: 49,
    originalPrice: 99,
    sheets: "50 Worksheets",
    format: "PDF Download",
    classes: ["Nursery", "LKG", "UKG"],
    ages: ["3–4 Years", "4–5 Years", "5–6 Years"],
    subjects: ["Maths"],
    tag: "₹49 Mini Pack",
    badgeType: "popular",
    rating: 4.9,
    reviewsCount: 389,
    emoji: "🔢",
    tint: "#e6f8ee",
    shortDesc: "Number formation, counting objects, before/after/between, and greater than / smaller than (<, >, =).",
    curriculumSkills: ["Number Sense & Quantities", "Sequence & Patterns", "Number Comparisons", "Basic Shapes"],
    highlights: [
      "Numbers 1 to 20 tracing with finger and object counts",
      "Numbers 21 to 100 block grids and missing numbers",
      "Count and circle the correct digit exercises",
      "Concept of Zero, More vs Less, and Before/After numbers"
    ],
    samplePages: [
      {
        title: "Count, Trace and Match (1 to 10)",
        type: "math",
        badge: "Maths",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">Count and Circle the Correct Number</text>
          <!-- Box 1 -->
          <rect x="25" y="38" width="150" height="42" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="40" y="64" font-size="18">⭐⭐⭐</text>
          <text x="135" y="65" font-size="14" font-weight="bold" fill="#1583d8">[ 2 ]  [ 3 ]  [ 4 ]</text>
          <!-- Box 2 -->
          <rect x="25" y="88" width="150" height="42" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="40" y="114" font-size="18">🍎🍎🍎🍎</text>
          <text x="135" y="115" font-size="14" font-weight="bold" fill="#119a60">[ 3 ]  [ 4 ]  [ 5 ]</text>
          <!-- Box 3 -->
          <rect x="25" y="138" width="150" height="42" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="40" y="164" font-size="18">🐟🐟</text>
          <text x="135" y="165" font-size="14" font-weight="bold" fill="#f59e0b">[ 1 ]  [ 2 ]  [ 6 ]</text>
          <text x="100" y="210" font-size="10" fill="#64748b" text-anchor="middle">Complete the Number Line: 1, 2, __, 4, 5</text>
        </svg>`
      }
    ]
  },
  {
    id: "mini-phonics-cvc-50",
    name: "Phonics & CVC Word Ladders Pack",
    price: 79,
    originalPrice: 129,
    sheets: "50 Worksheets",
    format: "PDF Download",
    classes: ["LKG", "UKG", "Class 1"],
    ages: ["4–5 Years", "5–6 Years"],
    subjects: ["English"],
    tag: "Phonics Special",
    badgeType: "trending",
    rating: 4.9,
    reviewsCount: 312,
    emoji: "🗣️",
    tint: "#eaf3ff",
    shortDesc: "Short vowel sounds (a, e, i, o, u), 3-letter CVC blending (cat, pen, pig, pot, sun), and rhyming words.",
    curriculumSkills: ["Phoneme Blending", "CVC Word Reading", "Rhyming Awareness", "Early Sentence Fluency"],
    highlights: [
      "Word families: -at, -an, -ap, -en, -et, -in, -ig, -op, -ot, -ug, -un",
      "Look at picture, sound it out, and write the 3-letter word",
      "Phonic sound blending ladders with sound buttons (• • •)",
      "First sight words (the, a, is, on, in) and mini decodable sentences"
    ],
    samplePages: [
      {
        title: "CVC Short 'a' Word Family (-at, -an)",
        type: "phonics",
        badge: "Phonics",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">Blend & Read: Short 'a' CVC Words</text>
          <rect x="25" y="40" width="150" height="50" rx="6" fill="#f0f7ff" stroke="#bfdbfe"/>
          <text x="40" y="72" font-size="28">🐱</text>
          <text x="85" y="70" font-size="18" font-weight="bold" fill="#0d2352">c - a - t</text>
          <text x="150" y="70" font-size="16" font-weight="bold" fill="#1583d8">cat</text>
          <rect x="25" y="98" width="150" height="50" rx="6" fill="#fef2f2" stroke="#fecaca"/>
          <text x="40" y="130" font-size="28">🦇</text>
          <text x="85" y="128" font-size="18" font-weight="bold" fill="#0d2352">b - a - t</text>
          <text x="150" y="128" font-size="16" font-weight="bold" fill="#f43f5e">bat</text>
          <text x="100" y="185" font-size="10" fill="#475569" text-anchor="middle">Read the sentence: "The cat sat on a mat."</text>
        </svg>`
      }
    ]
  },

  // 3. CLASS COMPLETE PACKS (₹199 - ₹349 / 200 - 300 Sheets)
  {
    id: "complete-nursery-200",
    name: "Nursery Complete 1-Year Curriculum Pack",
    price: 199,
    originalPrice: 299,
    sheets: "200 Worksheets",
    format: "PDF Download",
    classes: ["Nursery"],
    ages: ["3–4 Years"],
    subjects: ["English", "Hindi", "Maths", "Art & Activity"],
    tag: "Curriculum Complete",
    badgeType: "curriculum",
    rating: 5.0,
    reviewsCount: 650,
    emoji: "🎒",
    tint: "#fff1e6",
    shortDesc: "All foundational subjects in one pack: Pre-writing, Alphabet A-Z, Hindi Swar, Numbers 1-20 & Art.",
    curriculumSkills: ["Full 1-Year Nursery Syllabus", "Pre-reading & Writing", "Basic Hindi & Math", "Motor Skills"],
    highlights: [
      "50 Pre-writing lines, waves, loops and curve tracing sheets",
      "50 English Alphabet A–Z letter recognition & coloring sheets",
      "40 Hindi Swar (अ-अः) akshar recognition & picture practice",
      "40 Maths numbers 1–20, shapes, sizing (big/small, tall/short)",
      "20 Coloring, dot-to-dot and fine-motor paper activities"
    ],
    samplePages: [
      {
        title: "Nursery All-in-One Curriculum Overview",
        type: "overview",
        badge: "Nursery",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="24" font-size="12" font-weight="bold" fill="#0d2352" text-anchor="middle">Nursery 4-Subject Bundle</text>
          <g transform="translate(25, 45)">
            <rect width="70" height="65" rx="6" fill="#eff6ff" stroke="#bfdbfe"/>
            <text x="35" y="32" font-size="20" text-anchor="middle">🔤</text>
            <text x="35" y="52" font-size="9" font-weight="bold" fill="#1e40af" text-anchor="middle">English (50)</text>
          </g>
          <g transform="translate(105, 45)">
            <rect width="70" height="65" rx="6" fill="#faf5ff" stroke="#e9d5ff"/>
            <text x="35" y="32" font-size="20" text-anchor="middle">अ</text>
            <text x="35" y="52" font-size="9" font-weight="bold" fill="#6b21a8" text-anchor="middle">Hindi (40)</text>
          </g>
          <g transform="translate(25, 120)">
            <rect width="70" height="65" rx="6" fill="#f0fdf4" stroke="#bbf7d0"/>
            <text x="35" y="32" font-size="20" text-anchor="middle">🔢</text>
            <text x="35" y="52" font-size="9" font-weight="bold" fill="#166534" text-anchor="middle">Maths (40)</text>
          </g>
          <g transform="translate(105, 120)">
            <rect width="70" height="65" rx="6" fill="#fffbeb" stroke="#fde68a"/>
            <text x="35" y="32" font-size="20" text-anchor="middle">🎨</text>
            <text x="35" y="52" font-size="9" font-weight="bold" fill="#92400e" text-anchor="middle">Activity (70)</text>
          </g>
          <text x="100" y="210" font-size="10" font-weight="bold" fill="#0d2352" text-anchor="middle">200 High-Resolution Printable Sheets</text>
        </svg>`
      }
    ]
  },
  {
    id: "complete-lkg-250",
    name: "LKG Complete 1-Year Curriculum Pack",
    price: 249,
    originalPrice: 399,
    sheets: "250 Worksheets",
    format: "PDF Download",
    classes: ["LKG"],
    ages: ["4–5 Years"],
    subjects: ["English", "Hindi", "Maths", "EVS / GK"],
    tag: "Most Popular Pack",
    badgeType: "bestseller",
    rating: 4.9,
    reviewsCount: 780,
    emoji: "📘",
    tint: "#e5f4ff",
    shortDesc: "Complete 250 worksheets: Phonics, Small letters, Hindi Swar-Vyanjan, Numbers 1-50, and EVS.",
    curriculumSkills: ["LKG CBSE / ICSE Standard", "Phonics & CVC Words", "Hindi Akshar Gyan", "Numbers & Patterns", "Environmental Studies"],
    highlights: [
      "70 English worksheets: Small letters, Phonics letter sounds & 3-letter CVC words",
      "60 Hindi worksheets: Swar complete and Vyanjan (क से म) with pictures",
      "60 Maths worksheets: Numbers 1 to 50, Before/After, Greater/Smaller, Shapes & Patterns",
      "35 EVS worksheets: Body parts, Animals, Fruits, Vegetables, Seasons & Transport",
      "25 Creative worksheets: Dot-to-dot, mazes, and spot the difference"
    ],
    samplePages: [
      {
        title: "LKG Curriculum Multi-Subject Preview",
        type: "overview",
        badge: "LKG",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="24" font-size="12" font-weight="bold" fill="#0d2352" text-anchor="middle">LKG 250 Worksheets Syllabus</text>
          <text x="100" y="42" font-size="9" fill="#64748b" text-anchor="middle">Aligned with CBSE, ICSE & State Boards</text>
          <rect x="20" y="55" width="160" height="32" rx="4" fill="#eff6ff"/>
          <text x="30" y="75" font-size="10" font-weight="bold" fill="#1e40af">🔤 Phonics & 3-Letter Words (70)</text>
          <rect x="20" y="93" width="160" height="32" rx="4" fill="#faf5ff"/>
          <text x="30" y="113" font-size="10" font-weight="bold" fill="#6b21a8">अ Swar & Vyanjan Tracing (60)</text>
          <rect x="20" y="131" width="160" height="32" rx="4" fill="#f0fdf4"/>
          <text x="30" y="151" font-size="10" font-weight="bold" fill="#166534">🔢 Numbers 1-50 & Patterns (60)</text>
          <rect x="20" y="169" width="160" height="32" rx="4" fill="#fff7ed"/>
          <text x="30" y="189" font-size="10" font-weight="bold" fill="#c2410c">🌱 EVS: Animals, Senses, Plants (35)</text>
        </svg>`
      }
    ]
  },
  {
    id: "complete-ukg-300",
    name: "UKG Complete 1-Year Curriculum Pack",
    price: 299,
    originalPrice: 499,
    sheets: "300 Worksheets",
    format: "PDF Download",
    classes: ["UKG"],
    ages: ["5–6 Years"],
    subjects: ["English", "Hindi", "Maths", "EVS / GK"],
    tag: "School Ready 🎓",
    badgeType: "curriculum",
    rating: 4.9,
    reviewsCount: 540,
    emoji: "🎓",
    tint: "#edf7ee",
    shortDesc: "School readiness pack: Simple sentences, Hindi Matras, Addition & Subtraction, and General Knowledge.",
    curriculumSkills: ["Reading Fluency", "Hindi Matra Foundation", "Math Operations (+ / -)", "General Awareness"],
    highlights: [
      "80 English: Sight words, sentence reading, 'This/That', 'In/On/Under', Simple comprehension",
      "75 Hindi: Complete Matras (आ, इ, ई, उ, ऊ, ए), Do/Teen akshar wale shabd, Vakya abhyas",
      "75 Maths: Single-digit Addition, Subtraction with pictures, Skip counting by 2, 5, 10, Clock reading",
      "40 EVS & GK: Community helpers, Solar system, Water cycle, Living vs Non-living, Good manners",
      "30 Logical reasoning, sequencing stories, and brain puzzles"
    ],
    samplePages: [
      {
        title: "UKG Math & Reading Progression",
        type: "overview",
        badge: "UKG",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">UKG Addition & Sentence Reading</text>
          <rect x="20" y="38" width="160" height="42" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="35" y="64" font-size="16">🍎🍎 + 🍎 = [ 3 ]</text>
          <rect x="20" y="88" width="160" height="42" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="35" y="114" font-size="13" font-weight="bold" fill="#0d2352">Hindi: र + ा + म = राम</text>
          <rect x="20" y="138" width="160" height="42" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="35" y="164" font-size="12" fill="#1583d8">"This is a red ball. It bounces."</text>
        </svg>`
      }
    ]
  },
  {
    id: "complete-class1-2-250",
    name: "Class 1 & 2 Foundation Mastery Pack",
    price: 349,
    originalPrice: 599,
    sheets: "250 Worksheets",
    format: "PDF Download",
    classes: ["Class 1", "Class 2"],
    ages: ["6–7 Years", "7+ Years"],
    subjects: ["English", "Hindi", "Maths", "EVS / GK"],
    tag: "Primary Standard",
    badgeType: "primary",
    rating: 4.8,
    reviewsCount: 290,
    emoji: "🏫",
    tint: "#f5efff",
    shortDesc: "English Grammar (Nouns, Verbs), Hindi Shabd & Vakya Nirman, 2-digit Carry Math, and Science.",
    curriculumSkills: ["Grammar Fundamentals", "Mental Maths & Word Problems", "Hindi Rachnatmak Lekhan", "Environmental Science"],
    highlights: [
      "70 English: Nouns, Pronouns, Verbs, Singular/Plural, Articles (A/An/The), Reading Comprehension",
      "60 Hindi: Matra purnata, Vilom shabd, Paryayvachi shabd, Chitra varnan, Laghu kahaniyan",
      "70 Maths: 2-digit Addition/Subtraction with carry/borrow, Multiplication tables (2 to 10), Word problems, Money & Time",
      "50 EVS/Science: Plants & Animals life cycles, Our Body organs, Solar system, Weather & Map basics"
    ],
    samplePages: [
      {
        title: "Class 1-2 Math & Grammar Sheet",
        type: "primary",
        badge: "Class 1-2",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">Class 1-2 Addition with Carry</text>
          <rect x="25" y="40" width="70" height="60" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="60" y="65" font-size="14" font-family="monospace">  2 5</text>
          <text x="60" y="80" font-size="14" font-family="monospace">+ 1 8</text>
          <line x1="35" y1="86" x2="85" y2="86" stroke="#000" stroke-width="1"/>
          <text x="60" y="98" font-size="14" font-family="monospace" fill="#2563eb">  4 3</text>
          <rect x="105" y="40" width="70" height="60" rx="4" fill="#fef2f2" stroke="#fecaca"/>
          <text x="140" y="65" font-size="12" font-weight="bold" fill="#991b1b" text-anchor="middle">Nouns:</text>
          <text x="140" y="82" font-size="9" fill="#475569" text-anchor="middle">Boy, Delhi, Cat</text>
        </svg>`
      }
    ]
  },

  // 4. SUBJECT SPECIALIST PACKS (₹89 - ₹129)
  {
    id: "spec-hindi-matra-100",
    name: "Hindi Matra Gyan & Shabd Nirman",
    price: 119,
    originalPrice: 199,
    sheets: "100 Worksheets",
    format: "PDF Download",
    classes: ["UKG", "Class 1", "Class 2"],
    ages: ["5–6 Years", "6–7 Years"],
    subjects: ["Hindi"],
    tag: "Hindi Specialist",
    badgeType: "hindi",
    rating: 4.9,
    reviewsCount: 360,
    emoji: "📖",
    tint: "#fff5eb",
    shortDesc: "Complete guide to all 12 Hindi Matras (ा, ि, ी, ु, ू, etc.), letter blending, word formation and sentences.",
    curriculumSkills: ["12 Matra Mastery", "Shabd Nirman (Word Building)", "Vakya Rachna (Sentences)", "Spelling Accuracy"],
    highlights: [
      "Individual worksheets for each of the 12 matras",
      "Do, teen aur chaar akshar ke bina matra wale shabd",
      "Matra lagakar naye shabd banana",
      "Chitra dekhkar sahi matra lagao aur vakya pura karo"
    ],
    samplePages: [
      {
        title: "इ (ि) एवं ई (ी) की मात्रा का अभ्यास",
        type: "hindi",
        badge: "Hindi",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">मात्रा ज्ञान: इ (ि) और ई (ी)</text>
          <rect x="20" y="45" width="160" height="42" rx="4" fill="#fff7ed" stroke="#fed7aa"/>
          <text x="35" y="70" font-size="14">क + ि + त + ा + ब = किताब 📖</text>
          <rect x="20" y="95" width="160" height="42" rx="4" fill="#eff6ff" stroke="#bfdbfe"/>
          <text x="35" y="120" font-size="14">म + छ + ल + ी = मछली 🐟</text>
        </svg>`
      }
    ]
  },
  {
    id: "spec-art-brain-100",
    name: "Art, Mazes & Brain Development Activity Pack",
    price: 99,
    originalPrice: 169,
    sheets: "100 Worksheets",
    format: "PDF Download",
    classes: ["Play Group", "Nursery", "LKG", "UKG"],
    ages: ["2–3 Years", "3–4 Years", "4–5 Years"],
    subjects: ["Art & Activity"],
    tag: "Screen-Free Fun",
    badgeType: "activity",
    rating: 5.0,
    reviewsCount: 470,
    emoji: "🎨",
    tint: "#ffebee",
    shortDesc: "100 Creative brain-boosting activities: Labyrinths, Dot-to-dot, Cut & Paste crafts, Differences & Colouring.",
    curriculumSkills: ["Spatial Reasoning", "Hand-Eye Coordination", "Visual Focus & Patience", "Creative Expression"],
    highlights: [
      "30 Progressive Dot-to-dot pictures from 1 to 50",
      "25 Animal, transport, and festive mandala coloring pages",
      "20 Fun mazes (simple to intermediate difficulty)",
      "15 Cut, paste and shape assembly craft worksheets",
      "10 Spot the 5 differences visual puzzles"
    ],
    samplePages: [
      {
        title: "Dot-to-Dot & Maze Puzzle Sample",
        type: "art",
        badge: "Brain Games",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">Connect Dots: 1 to 10</text>
          <text x="100" y="90" font-size="34" text-anchor="middle">⭐</text>
          <text x="60" y="60" font-size="10" fill="#2563eb">1 •</text>
          <text x="130" y="60" font-size="10" fill="#2563eb">• 2</text>
          <text x="150" y="100" font-size="10" fill="#2563eb">• 3</text>
          <text x="120" y="130" font-size="10" fill="#2563eb">• 4</text>
          <text x="70" y="130" font-size="10" fill="#2563eb">• 5</text>
          <rect x="25" y="160" width="150" height="50" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="100" y="190" font-size="10" fill="#64748b" text-anchor="middle">Help the Bunny 🐰 find the Carrot 🥕</text>
        </svg>`
      }
    ]
  },
  {
    id: "spec-evs-gk-80",
    name: "My First EVS & General Knowledge Pack",
    price: 99,
    originalPrice: 159,
    sheets: "80 Worksheets",
    format: "PDF Download",
    classes: ["LKG", "UKG", "Class 1"],
    ages: ["4–5 Years", "5–6 Years", "6–7 Years"],
    subjects: ["EVS / GK"],
    tag: "Explore World",
    badgeType: "evs",
    rating: 4.8,
    reviewsCount: 295,
    emoji: "🌱",
    tint: "#e8f8ed",
    shortDesc: "Body parts, Animals, Fruits, Vegetables, Seasons, Community helpers, and Good habits.",
    curriculumSkills: ["Environmental Awareness", "Classification & Sorting", "Human Body & Senses", "Community Roles"],
    highlights: [
      "Our 5 Senses and healthy habits matching",
      "Domestic vs Wild animals sorting worksheets",
      "Fruits & vegetables classification and color recognition",
      "Seasons (Summer, Monsoon, Winter) clothes and food matching",
      "Community helpers (Doctor, Police, Firefighter, Teacher)"
    ],
    samplePages: [
      {
        title: "EVS Animals & Senses Matching",
        type: "evs",
        badge: "EVS",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">Match Senses with Objects</text>
          <text x="40" y="60" font-size="16">👀 Eyes</text>
          <text x="140" y="60" font-size="16">📖 Book</text>
          <text x="40" y="100" font-size="16">👃 Nose</text>
          <text x="140" y="100" font-size="16">🌸 Flower</text>
          <text x="40" y="140" font-size="16">👂 Ears</text>
          <text x="140" y="140" font-size="16">🔔 Bell</text>
          <path d="M 75 55 L 130 55" stroke="#3b82f6" stroke-dasharray="2 2"/>
          <path d="M 75 95 L 130 95" stroke="#10b981" stroke-dasharray="2 2"/>
          <path d="M 75 135 L 130 135" stroke="#f59e0b" stroke-dasharray="2 2"/>
        </svg>`
      }
    ]
  },
  {
    id: "spec-rhymes-poems-60",
    name: "Rhymes & Action Bal Geet Activity Pack",
    price: 89,
    originalPrice: 149,
    sheets: "60 Worksheets",
    format: "PDF Download",
    classes: ["Play Group", "Nursery", "LKG"],
    ages: ["2–3 Years", "3–4 Years"],
    subjects: ["Rhymes & Poems"],
    tag: "Music & Action",
    badgeType: "rhymes",
    rating: 4.8,
    reviewsCount: 220,
    emoji: "🎵",
    tint: "#f0f8ff",
    shortDesc: "Famous English Nursery Rhymes & Hindi Bal Geet with coloring, sequencing, and action cues.",
    curriculumSkills: ["Rhythm & Memory", "Rhyme Sequencing", "Vocabulary in Context", "Story Telling"],
    highlights: [
      "15 English Rhymes: Twinkle Star, Baa Baa Black Sheep, Humpty Dumpty, Wheels on the Bus",
      "15 Hindi Bal Geet: मछली जल की रानी, तितली उड़ी, चंदा मामा, हाथी राजा",
      "Rhyme sequencing cut-and-paste story cards",
      "Character coloring and sing-along lyrics on every page"
    ],
    samplePages: [
      {
        title: "मछली जल की रानी है — Action Sheet",
        type: "rhymes",
        badge: "Bal Geet",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="22" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">मछली जल की रानी है</text>
          <text x="100" y="80" font-size="44" text-anchor="middle">🐠</text>
          <text x="100" y="110" font-size="10" fill="#1e40af" text-anchor="middle">जीवन उसका पानी है</text>
          <text x="100" y="125" font-size="10" fill="#1e40af" text-anchor="middle">हाथ लगाओ तो डर जाएगी</text>
          <text x="100" y="140" font-size="10" fill="#1e40af" text-anchor="middle">बाहर निकालो तो मर जाएगी</text>
          <rect x="25" y="165" width="150" height="40" rx="4" fill="#eff6ff" stroke="#bfdbfe"/>
          <text x="100" y="190" font-size="9" fill="#0d2352" text-anchor="middle">Color the fish and water waves 🌊</text>
        </svg>`
      }
    ]
  },

  // 5. PRINTED PHYSICAL BOOKS (Spiral Bound, 100 GSM Paper, Delivered to Doorstep)
  {
    id: "book-nursery-allinone-120",
    name: "Kidguru All-in-One Nursery Printed Practice Book",
    price: 299,
    originalPrice: 399,
    sheets: "120 Printed Pages",
    format: "Printed Book",
    classes: ["Play Group", "Nursery"],
    ages: ["2–3 Years", "3–4 Years"],
    subjects: ["English", "Hindi", "Maths", "Art & Activity"],
    tag: "Printed Book 📦",
    badgeType: "book",
    rating: 4.9,
    reviewsCount: 410,
    emoji: "📚",
    tint: "#fff8e1",
    shortDesc: "Thick 100 GSM bleed-resistant physical book. Kid-friendly spiral bound lies 100% flat on desk.",
    curriculumSkills: ["Screen-Free Daily Habit", "Pencil Grip & Control", "Complete Nursery Syllabus", "Durable Wipe-Clean Cover"],
    highlights: [
      "120 Pages printed on heavy 100 GSM child-safe paper (crayon & marker friendly)",
      "Smooth round-corner spiral binding - easy for little hands to flip",
      "Covers English A-Z, Hindi Swar, Numbers 1-20, Patterns, and Coloring",
      "Pan-India doorstep delivery with tracking within 3–5 business days"
    ],
    samplePages: [
      {
        title: "Physical Spiral Book Specifications",
        type: "book",
        badge: "Printed Book",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="24" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">Physical Spiral Book Specs</text>
          <rect x="20" y="45" width="160" height="135" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
          <!-- Spiral rings illustration -->
          <circle cx="28" cy="65" r="4" fill="#64748b"/>
          <circle cx="28" cy="90" r="4" fill="#64748b"/>
          <circle cx="28" cy="115" r="4" fill="#64748b"/>
          <circle cx="28" cy="140" r="4" fill="#64748b"/>
          <circle cx="28" cy="165" r="4" fill="#64748b"/>
          <text x="105" y="80" font-size="12" font-weight="bold" fill="#0d2352" text-anchor="middle">100 GSM Paper</text>
          <text x="105" y="100" font-size="9" fill="#64748b" text-anchor="middle">Non-bleeding thick sheets</text>
          <text x="105" y="125" font-size="12" font-weight="bold" fill="#1583d8" text-anchor="middle">Spiral Ring Binding</text>
          <text x="105" y="145" font-size="9" fill="#64748b" text-anchor="middle">Lies 100% flat on desk</text>
          <text x="100" y="210" font-size="10" font-weight="bold" fill="#119a60" text-anchor="middle">Delivered via Speed Post / BlueDart</text>
        </svg>`
      }
    ]
  },
  {
    id: "book-sulekh-dual-80",
    name: "Hindi & English Sulekh Dual Handwriting Practice Book",
    price: 199,
    originalPrice: 279,
    sheets: "80 Printed Pages",
    format: "Printed Book",
    classes: ["LKG", "UKG", "Class 1"],
    ages: ["4–5 Years", "5–6 Years", "6–7 Years"],
    subjects: ["English", "Hindi"],
    tag: "Printed Book 📦",
    badgeType: "book",
    rating: 4.8,
    reviewsCount: 315,
    emoji: "✍️",
    tint: "#e6f5ff",
    shortDesc: "Dual 4-line English handwriting practice and 5-line authentic Hindi Sulekh in one durable physical book.",
    curriculumSkills: ["Handwriting Neatness", "Line Proportions", "Speed & Alignment", "Bilingual Literacy"],
    highlights: [
      "80 Heavy duty practice pages (40 English lines + 40 Hindi 5-lines)",
      "Letter formation guide arrows at the top of every page",
      "Word and sentence copying practice for primary school readiness",
      "Laminated spill-proof protective front and back cover"
    ],
    samplePages: [
      {
        title: "Dual Lined Physical Writing Book",
        type: "book",
        badge: "Printed Book",
        previewSvg: `<svg viewBox="0 0 200 240" class="svg-sheet">
          <rect width="200" height="240" rx="6" fill="#fff" stroke="#d5e3f2" stroke-width="2"/>
          <text x="100" y="24" font-size="11" font-weight="bold" fill="#0d2352" text-anchor="middle">Dual Rule: English & Hindi</text>
          <!-- English 4-line -->
          <text x="30" y="55" font-size="10" font-weight="bold" fill="#1583d8">English 4-Line Guide:</text>
          <line x1="25" y1="65" x2="175" y2="65" stroke="#f43f5e"/>
          <line x1="25" y1="75" x2="175" y2="75" stroke="#94a3b8" stroke-dasharray="2 2"/>
          <line x1="25" y1="85" x2="175" y2="85" stroke="#3b82f6"/>
          <line x1="25" y1="95" x2="175" y2="95" stroke="#94a3b8"/>
          <!-- Hindi 5-line -->
          <text x="30" y="125" font-size="10" font-weight="bold" fill="#9333ea">Hindi 5-Line Guide:</text>
          <line x1="25" y1="135" x2="175" y2="135" stroke="#94a3b8"/>
          <line x1="25" y1="145" x2="175" y2="145" stroke="#3b82f6"/>
          <line x1="25" y1="155" x2="175" y2="155" stroke="#3b82f6" stroke-dasharray="2 2"/>
          <line x1="25" y1="165" x2="175" y2="165" stroke="#3b82f6"/>
          <line x1="25" y1="175" x2="175" y2="175" stroke="#94a3b8"/>
        </svg>`
      }
    ]
  }
];

const MEGA_BUNDLE_DATA = {
  id: "mega-bundle-230",
  name: "My First Learning Bundle (230 Sheets)",
  tag: "🔥 BEST VALUE MEGA PACK",
  price: 699,
  originalPrice: 1199,
  discount: "42% OFF",
  sheets: "230 Worksheets",
  format: "PDF Download",
  age: "3–5 Years",
  classes: ["Nursery", "LKG"],
  emoji: "🧒",
  description: "The complete all-in-one early childhood package. Covers foundational English, Hindi, Maths, Tracing, Colouring and Brain Activities for ages 3 to 5.",
  breakdown: [
    { title: "English A-Z & Phonics", count: "50 Sheets", icon: "📘" },
    { title: "Hindi Swar & Vyanjan", count: "50 Sheets", icon: "📕" },
    { title: "Maths Numbers & Shapes", count: "50 Sheets", icon: "📗" },
    { title: "Colouring & Drawing", count: "30 Sheets", icon: "🎨" },
    { title: "Tracing & Pre-Writing", count: "30 Sheets", icon: "✏️" },
    { title: "Brain Teaser Activities", count: "20 Sheets", icon: "🧩" }
  ],
  totalSavings: 500
};

const TESTIMONIALS = [
  {
    name: "Priyanka Saxena",
    role: "Mother of 4-yr-old Aarav (Nursery, Delhi)",
    avatar: "👩‍👦",
    rating: 5,
    text: "Kidguru worksheets have reduced my son's screen time completely. The Hindi Swar and English tracing sheets have proper guidelines and cute pictures. High quality printing at home!"
  },
  {
    name: "Sunita Sharma",
    role: "Headmistress, Little Angels Play School (Jaipur)",
    avatar: "🏫",
    rating: 5,
    text: "We use the LKG and Nursery Complete packs for our daily school practice sheets. The curriculum progression from simple lines to letters and phonics is perfectly planned."
  },
  {
    name: "Rohan & Sneha Joshi",
    role: "Parents of 5-yr-old Ananya (Pune)",
    avatar: "👨‍👩‍👧",
    rating: 5,
    text: "Ordered the printed Nursery book and downloaded the ₹49 Mini packs. The WhatsApp delivery is instant and the physical book paper is thick and does not bleed with sketch pens!"
  }
];

const FAQ_DATA = [
  {
    q: "How will I receive my PDF worksheets after ordering?",
    a: "Immediately upon placing your order, our automated system generates your high-resolution, print-ready PDF files and sends the download links directly to your WhatsApp number and email. You have lifetime access and can reprint anytime."
  },
  {
    q: "Will printing at home consume a lot of printer ink?",
    a: "No! All Kidguru worksheets are specifically engineered with clean, ink-efficient line borders and high-contrast black outlines. They print cleanly in standard black & white or color mode without wasting expensive cartridge ink."
  },
  {
    q: "Can preschools, daycares and private tutors use these worksheets?",
    a: "Yes! Thousands of preschool teachers and home tutors use Kidguru packs for daily classroom homework, summer assignments, and assessments. You can print multiple copies for your students."
  },
  {
    q: "How are Printed Books dispatched and what is the delivery timeline?",
    a: "Our printed books are spiral-bound with thick 100 GSM non-bleed paper and protective covers. They are dispatched within 24 hours via BlueDart, Delhivery, or India Post Speed Post, reaching your doorstep in 3 to 5 working days anywhere in India."
  },
  {
    q: "Can I print the worksheets again if my child makes a mistake?",
    a: "Yes, absolutely! With the PDF packs, you can print each worksheet as many times as you like. If your child needs revision on letters or math sums, simply print that single page again without rebuying."
  },
  {
    q: "How does payment work on WhatsApp?",
    a: "When you tap 'Confirm Order on WhatsApp', your complete cart breakdown is drafted automatically. We accept all UPI apps (GPay, PhonePe, Paytm), Netbanking, and Credit/Debit cards. You receive your PDF link instantly after payment."
  }
];

const COUPONS = {
  "WELCOME50": { discount: 50, minOrder: 249, type: "flat", desc: "Flat ₹50 OFF on orders above ₹249" },
  "FIRST10": { discount: 10, minOrder: 99, type: "percent", desc: "10% OFF on all packs" }
};
