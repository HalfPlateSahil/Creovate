import {
  AlignLeft,
  AtSign,
  BarChart3,
  Bot,
  Brain,
  CalendarRange,
  Captions,
  Clapperboard,
  Download,
  FileSearch,
  FileText,
  FolderKanban,
  Globe,
  Hash,
  Inbox,
  KeyRound,
  LayoutTemplate,
  LineChart,
  Lightbulb,
  Link2,
  Mail,
  MessageSquare,
  Mic,
  PenLine,
  Repeat2,
  Rss,
  Search,
  Share2,
  Sparkles,
  Star,
  Tag,
  Target,
  Telescope,
  TrendingUp,
  Type,
  Video,
  WandSparkles,
  Zap,
  Wrench,
  ImageIcon,
  Scissors,
  FileBox,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// ─── Segments & Stats ────────────────────────────────────────────────────────

export const creatorSegments = [
  "YouTube creators",
  "Instagram creators",
  "TikTok teams",
  "Podcasters",
  "Blog publishers",
  "Newsletter operators",
  "Course builders",
  "Agencies",
];

export const platformStats = [
  { label: "Creator tool modules", value: "40+" },
  { label: "Supported creator types", value: "8" },
  { label: "AI providers ready", value: "5" },
  { label: "Unified dashboard", value: "1" },
];

// ─── Workflow & Highlights ────────────────────────────────────────────────────

export const workflowSteps = [
  {
    title: "Connect your workspace",
    description:
      "Sign in with Supabase auth, create your creator profile, and keep your workspace synced everywhere.",
    icon: Sparkles,
  },
  {
    title: "Bring your own AI keys",
    description:
      "Paste your OpenAI, Anthropic, Gemini, Groq, or Mistral keys once and use them across every advanced tool.",
    icon: KeyRound,
  },
  {
    title: "Create from one interface",
    description:
      "Move from ideas to scripts, blogs, analytics, and publishing without juggling disconnected apps.",
    icon: WandSparkles,
  },
];

export const dashboardHighlights = [
  {
    title: "Today's creator cockpit",
    value: "12 items",
    detail: "Draft queue, AI prompts, and scheduled publishes synced in one place.",
    icon: CalendarRange,
  },
  {
    title: "AI-ready workflows",
    value: "OpenAI • Anthropic • Gemini",
    detail: "Each advanced tool can run with the creator's own provider key.",
    icon: Brain,
  },
  {
    title: "Repurpose engine",
    value: "1 long-form → 6 outputs",
    detail: "Turn one video or blog into clips, captions, threads, newsletters, and SEO summaries.",
    icon: Captions,
  },
  {
    title: "Growth analytics",
    value: "Weekly pulse",
    detail: "Track performance themes and turn insights into new content ideas.",
    icon: LineChart,
  },
];

export const exampleProjects = [
  {
    name: "Launch week content sprint",
    type: "YouTube + Instagram",
    status: "In progress",
    tasksCompleted: 17,
    tasksTotal: 24,
  },
  {
    name: "Podcast growth loop",
    type: "Podcast + Newsletter",
    status: "Ready to publish",
    tasksCompleted: 9,
    tasksTotal: 10,
  },
  {
    name: "SEO pillar article cluster",
    type: "Blog",
    status: "Needs review",
    tasksCompleted: 11,
    tasksTotal: 16,
  },
];

// ─── AI Providers ─────────────────────────────────────────────────────────────

export const aiProviders = [
  {
    id: "puter",
    name: "Puter (Free)",
    hint: "Free AI — GPT-4.1, Claude, Gemini, Llama, DeepSeek and more with no API key required.",
  },
  {
    id: "openai",
    name: "OpenAI",
    hint: "GPT-4o, GPT-4.1, o3-mini and more — industry-standard models for any task.",
  },
  {
    id: "anthropic",
    name: "Anthropic",
    hint: "Claude Opus & Sonnet — great for long-form reasoning and structured output.",
  },
  {
    id: "google",
    name: "Google Gemini",
    hint: "Gemini 2.0 Flash, 1.5 Pro — fast and multimodal with large context windows.",
  },
  {
    id: "groq",
    name: "Groq",
    hint: "Ultra-fast inference on Llama, Mixtral and other open-source models.",
  },
  {
    id: "mistral",
    name: "Mistral AI",
    hint: "Mistral Large, Codestral, Mixtral — European AI with strong reasoning.",
  },
  {
    id: "freepik",
    name: "Freepik API",
    hint: "High-quality fast image generation from Freepik.",
  },
  {
    id: "leonardo",
    name: "Leonardo.Ai",
    hint: "Creative and stylistic image generations and textures.",
  },
  {
    id: "github",
    name: "GitHub Models",
    hint: "Access a variety of models via GitHub API.",
  },
] as const;

export type ProviderId = (typeof aiProviders)[number]["id"];

// ─── Tool Categories ──────────────────────────────────────────────────────────

export type ToolCategory = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  accentColor: string; // Tailwind text color class
  bgColor: string;     // Tailwind bg color class (muted)
  borderColor: string; // Tailwind border color class
};

export const toolCategories: ToolCategory[] = [
  {
    id: "writing",
    name: "Writing & Copy",
    description: "Generate high-quality written content for any format or platform.",
    icon: PenLine,
    accentColor: "text-blue-400",
    bgColor: "bg-blue-400/10",
    borderColor: "border-blue-400/20",
  },
  {
    id: "social",
    name: "Social Media",
    description: "Create scroll-stopping content for every social platform.",
    icon: Share2,
    accentColor: "text-pink-400",
    bgColor: "bg-pink-400/10",
    borderColor: "border-pink-400/20",
  },
  {
    id: "video",
    name: "Video & YouTube",
    description: "Script, plan, optimize and repurpose your video content.",
    icon: Video,
    accentColor: "text-red-400",
    bgColor: "bg-red-400/10",
    borderColor: "border-red-400/20",
  },
  {
    id: "seo",
    name: "SEO & Content",
    description: "Rank higher and drive organic traffic with AI-powered SEO tools.",
    icon: Search,
    accentColor: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    borderColor: "border-emerald-400/20",
  },
  {
    id: "repurpose",
    name: "Repurposing",
    description: "Turn one piece of content into many across different channels.",
    icon: Repeat2,
    accentColor: "text-violet-400",
    bgColor: "bg-violet-400/10",
    borderColor: "border-violet-400/20",
  },
  {
    id: "email",
    name: "Email Marketing",
    description: "Write emails that get opened, read, and clicked.",
    icon: Mail,
    accentColor: "text-amber-400",
    bgColor: "bg-amber-400/10",
    borderColor: "border-amber-400/20",
  },
  {
    id: "brand",
    name: "Brand & Strategy",
    description: "Build a compelling brand and marketing strategy with AI.",
    icon: Star,
    accentColor: "text-teal-400",
    bgColor: "bg-teal-400/10",
    borderColor: "border-teal-400/20",
  },
  {
    id: "ai-ops",
    name: "AI Workspace",
    description: "Advanced AI tools for power users — prompts, playground, and more.",
    icon: Bot,
    accentColor: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
    borderColor: "border-cyan-400/20",
  },
  {
    id: "media",
    name: "Media & Utilities",
    description: "Client-side tools to convert, edit, and process your media securely.",
    icon: Wrench,
    accentColor: "text-orange-400",
    bgColor: "bg-orange-400/10",
    borderColor: "border-orange-400/20",
  },
];

// ─── Tool Field Types ─────────────────────────────────────────────────────────

export type ToolFieldType = "text" | "textarea" | "select" | "number";

export type ToolField = {
  id: string;
  label: string;
  type: ToolFieldType;
  placeholder?: string;
  options?: string[];
  required: boolean;
  rows?: number;
  hint?: string;
};

// ─── Creator Tool ─────────────────────────────────────────────────────────────

export type CreatorTool = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  icon: LucideIcon;
  tier: "free" | "ai";
  tags: string[];
  fields: ToolField[];
  promptTemplate: string; // {fieldId} placeholders replaced at runtime
  systemPrompt: string;
};

// ─── Tool Catalog ─────────────────────────────────────────────────────────────

export const creatorTools: CreatorTool[] = [
  // ── MEDIA & UTILITIES (Non-AI) ──────────────────────────────────────────────
  {
    id: "image-converter",
    name: "Image Converter",
    tagline: "Fast, private browser-based image conversion",
    description: "Convert images between formats (PNG, JPG, WebP) directly in your browser without uploading to any server.",
    category: "media",
    icon: ImageIcon,
    tier: "free",
    tags: ["image", "converter", "utility", "free"],
    fields: [],
    systemPrompt: "",
    promptTemplate: "",
  },
  {
    id: "pdf-editor",
    name: "PDF Editor",
    tagline: "Merge and modify PDFs securely",
    description: "Easily merge multiple PDF files or manipulate pages directly in your browser.",
    category: "media",
    icon: FileBox,
    tier: "free",
    tags: ["pdf", "editor", "merge", "free"],
    fields: [],
    systemPrompt: "",
    promptTemplate: "",
  },
  {
    id: "video-editor",
    name: "Video Editor",
    tagline: "Web-based timeline video editing",
    description: "Trim and convert videos quickly without waiting for cloud uploads.",
    category: "media",
    icon: Scissors,
    tier: "free",
    tags: ["video", "editor", "trim", "free"],
    fields: [],
    systemPrompt: "",
    promptTemplate: "",
  },
  // ── WRITING ───────────────────────────────────────────────────────────────
  {
    id: "blog-post-generator",
    name: "Blog Post Generator",
    tagline: "Full blog posts in seconds",
    description:
      "Generate SEO-optimized, engaging blog posts with proper structure, headings, and CTAs.",
    category: "writing",
    icon: FileText,
    tier: "ai",
    tags: ["blog", "writing", "seo", "long-form"],
    fields: [
      {
        id: "topic",
        label: "Blog Topic",
        type: "text",
        placeholder: "e.g. How to build a morning routine for creators",
        required: true,
      },
      {
        id: "audience",
        label: "Target Audience",
        type: "text",
        placeholder: "e.g. Freelance designers aged 25-35",
        required: true,
      },
      {
        id: "tone",
        label: "Tone of Voice",
        type: "select",
        options: ["Conversational", "Professional", "Educational", "Inspirational", "Persuasive"],
        required: true,
      },
      {
        id: "wordCount",
        label: "Word Count",
        type: "select",
        options: ["500-700 words", "800-1200 words", "1500-2000 words", "2500+ words"],
        required: true,
      },
      {
        id: "keywords",
        label: "Target Keywords (optional)",
        type: "text",
        placeholder: "e.g. morning routine, productivity, creator",
        required: false,
        hint: "Comma-separated keywords to include naturally.",
      },
    ],
    systemPrompt:
      "You are an expert blog writer and content strategist. You write engaging, well-structured, SEO-friendly blog posts that rank well and provide genuine value to readers. Always include a compelling introduction, well-organized body with H2/H3 headings, and a strong conclusion with a CTA.",
    promptTemplate:
      "Write a {wordCount} blog post about: {topic}\n\nTarget audience: {audience}\nTone: {tone}\n{keywords|Keywords to include naturally: {keywords}}\n\nInclude:\n- A compelling headline and meta description suggestion\n- An engaging introduction that hooks the reader\n- 4-6 main sections with H2 headings\n- Bullet points and numbered lists where appropriate\n- A strong conclusion with a clear CTA\n- Internal linking opportunities suggestions",
  },
  {
    id: "youtube-script-writer",
    name: "YouTube Script Writer",
    tagline: "Structured scripts that keep viewers watching",
    description:
      "Create complete YouTube video scripts with hooks, intro, main content sections, and outro.",
    category: "writing",
    icon: Clapperboard,
    tier: "ai",
    tags: ["youtube", "script", "video", "writing"],
    fields: [
      {
        id: "topic",
        label: "Video Topic",
        type: "text",
        placeholder: "e.g. My complete content creation workflow",
        required: true,
      },
      {
        id: "duration",
        label: "Target Duration",
        type: "select",
        options: ["5-7 minutes", "8-12 minutes", "15-20 minutes", "20-30 minutes"],
        required: true,
      },
      {
        id: "style",
        label: "Video Style",
        type: "select",
        options: ["Tutorial / How-to", "Talking Head / Vlog", "Story / Narrative", "List / Roundup", "Case Study", "Q&A"],
        required: true,
      },
      {
        id: "channelNiche",
        label: "Channel Niche",
        type: "text",
        placeholder: "e.g. Personal finance for millennials",
        required: true,
      },
      {
        id: "cta",
        label: "Call to Action",
        type: "text",
        placeholder: "e.g. Subscribe and download my free content calendar",
        required: false,
      },
    ],
    systemPrompt:
      "You are a professional YouTube scriptwriter who writes scripts that maximize watch time, engagement, and subscriber growth. You understand pattern interrupts, open loops, and storytelling techniques that keep viewers watching.",
    promptTemplate:
      "Write a complete YouTube script for a {duration} {style} video.\n\nTopic: {topic}\nChannel niche: {channelNiche}\n{cta|CTA: {cta}}\n\nInclude:\n- A pattern-interrupt hook (first 30 seconds)\n- Teaser of what viewers will learn\n- Clear chapter structure with B-roll cues\n- Engagement prompts (like, comment, subscribe)\n- Strong outro with CTA\n\nFormat with [HOOK], [INTRO], [SECTION], [OUTRO] markers.",
  },
  {
    id: "linkedin-post-writer",
    name: "LinkedIn Post Writer",
    tagline: "Posts that build authority and generate leads",
    description:
      "Write high-performing LinkedIn posts with storytelling, insights, and professional CTAs.",
    category: "writing",
    icon: AlignLeft,
    tier: "ai",
    tags: ["linkedin", "professional", "social", "b2b"],
    fields: [
      {
        id: "topic",
        label: "Post Topic or Story",
        type: "textarea",
        rows: 3,
        placeholder: "e.g. A lesson I learned from my biggest client failure",
        required: true,
      },
      {
        id: "angle",
        label: "Post Angle",
        type: "select",
        options: ["Personal story", "Industry insight", "Contrarian take", "Actionable tips", "Career lesson", "Thought leadership"],
        required: true,
      },
      {
        id: "audience",
        label: "Target Audience",
        type: "text",
        placeholder: "e.g. Marketing managers and agency owners",
        required: true,
      },
      {
        id: "cta",
        label: "Desired Action",
        type: "text",
        placeholder: "e.g. Visit my website, book a call, or comment below",
        required: false,
      },
    ],
    systemPrompt:
      "You are a LinkedIn content strategist who writes posts that consistently achieve high engagement. You understand the LinkedIn algorithm, short-form storytelling, and how to position professionals as thought leaders without sounding salesy.",
    promptTemplate:
      "Write a high-performing LinkedIn post.\n\nTopic/Story: {topic}\nAngle: {angle}\nAudience: {audience}\n{cta|Desired action: {cta}}\n\nRequirements:\n- Hook first line that stops the scroll (no 'I' to start)\n- Short paragraphs (1-2 sentences max)\n- A clear narrative arc or insight\n- Personal + professional balance\n- 150-300 words\n- Relevant hashtags (3-5)\n- Engagement question at end",
  },
  {
    id: "product-description-writer",
    name: "Product Description Writer",
    tagline: "Descriptions that convert browsers to buyers",
    description:
      "Write compelling product descriptions highlighting benefits, features, and social proof triggers.",
    category: "writing",
    icon: Tag,
    tier: "ai",
    tags: ["ecommerce", "copywriting", "product", "conversion"],
    fields: [
      {
        id: "productName",
        label: "Product Name",
        type: "text",
        placeholder: "e.g. CreoPro Planner 2025",
        required: true,
      },
      {
        id: "keyFeatures",
        label: "Key Features & Benefits",
        type: "textarea",
        rows: 3,
        placeholder: "e.g. 200 pages, goal-setting system, weekly reviews, lay-flat binding",
        required: true,
      },
      {
        id: "targetCustomer",
        label: "Target Customer",
        type: "text",
        placeholder: "e.g. Ambitious creators who want to organize their content and life",
        required: true,
      },
      {
        id: "format",
        label: "Format",
        type: "select",
        options: ["Short (50-100 words)", "Medium (150-200 words)", "Long (300-400 words)", "Bullet list + paragraph"],
        required: true,
      },
    ],
    systemPrompt:
      "You are a world-class ecommerce copywriter. You write product descriptions that focus on benefits over features, create desire, address objections, and drive purchase decisions using proven copywriting frameworks.",
    promptTemplate:
      "Write a {format} product description.\n\nProduct: {productName}\nKey features & benefits: {keyFeatures}\nTarget customer: {targetCustomer}\n\nFocus on:\n- Leading with the biggest benefit\n- Sensory and emotional language\n- Social proof triggers\n- Clear value proposition\n- Natural keyword inclusion",
  },
  {
    id: "press-release-generator",
    name: "Press Release Generator",
    tagline: "Professional press releases that get picked up",
    description:
      "Generate properly formatted press releases for product launches, milestones, and company news.",
    category: "writing",
    icon: Rss,
    tier: "ai",
    tags: ["pr", "press release", "news", "journalism"],
    fields: [
      {
        id: "headline",
        label: "News Headline",
        type: "text",
        placeholder: "e.g. Creovate Launches AI-Powered Creator Toolkit",
        required: true,
      },
      {
        id: "details",
        label: "Key Details & Facts",
        type: "textarea",
        rows: 4,
        placeholder: "Include: who, what, when, where, why, and any statistics or quotes",
        required: true,
      },
      {
        id: "company",
        label: "Company / Creator Name",
        type: "text",
        placeholder: "e.g. Creovate by Jane Smith",
        required: true,
      },
      {
        id: "contact",
        label: "Contact Info",
        type: "text",
        placeholder: "e.g. press@creovate.com",
        required: false,
      },
    ],
    systemPrompt:
      "You are a seasoned PR professional and journalist. You write press releases in AP style that are newsworthy, concise, and structured to get picked up by media outlets.",
    promptTemplate:
      "Write a professional press release.\n\nHeadline: {headline}\nCompany: {company}\nDetails: {details}\n{contact|Contact: {contact}}\n\nFollow AP style with:\n- Dateline format\n- Inverted pyramid structure\n- A compelling lede\n- Two supporting paragraphs\n- A boilerplate about the company\n- ### to signal end",
  },

  // ── SOCIAL MEDIA ──────────────────────────────────────────────────────────
  {
    id: "instagram-caption-writer",
    name: "Instagram Caption Writer",
    tagline: "Captions that stop the scroll and drive engagement",
    description:
      "Write platform-optimized Instagram captions with storytelling, emojis, and hashtag strategy.",
    category: "social",
    icon: MessageSquare,
    tier: "ai",
    tags: ["instagram", "caption", "social media", "engagement"],
    fields: [
      {
        id: "postContext",
        label: "Post Context",
        type: "textarea",
        rows: 3,
        placeholder: "Describe your photo/video and what you want to communicate",
        required: true,
      },
      {
        id: "goal",
        label: "Post Goal",
        type: "select",
        options: ["Build community", "Drive website traffic", "Increase saves", "Boost comments", "Promote product", "Share story"],
        required: true,
      },
      {
        id: "tone",
        label: "Brand Tone",
        type: "select",
        options: ["Warm & personal", "Witty & playful", "Educational", "Motivational", "Aesthetic & minimal", "Bold & edgy"],
        required: true,
      },
      {
        id: "niche",
        label: "Your Niche",
        type: "text",
        placeholder: "e.g. Sustainable living for urban millennials",
        required: true,
      },
    ],
    systemPrompt:
      "You are an Instagram content strategist who masters the art of captions that drive engagement, saves, and follows. You write captions that feel authentic, use strategic line breaks for readability, and end with engagement prompts.",
    promptTemplate:
      "Write 3 Instagram caption variations for this post.\n\nContext: {postContext}\nGoal: {goal}\nTone: {tone}\nNiche: {niche}\n\nFor each variation include:\n- A hook first line\n- Story or insight body\n- Line breaks for readability\n- Relevant emojis (not overdone)\n- Engagement question\n- 20-25 strategic hashtags (mix of small, medium, large)  \n- CTA",
  },
  {
    id: "hashtag-generator",
    name: "Hashtag Generator",
    tagline: "Strategic hashtag sets that maximize reach",
    description:
      "Generate targeted hashtag strategies for Instagram, TikTok, LinkedIn, and Twitter/X.",
    category: "social",
    icon: Hash,
    tier: "ai",
    tags: ["hashtag", "instagram", "tiktok", "reach"],
    fields: [
      {
        id: "topic",
        label: "Content Topic",
        type: "text",
        placeholder: "e.g. Minimalist desk setup for remote workers",
        required: true,
      },
      {
        id: "platform",
        label: "Platform",
        type: "select",
        options: ["Instagram", "TikTok", "Twitter / X", "LinkedIn", "YouTube", "Pinterest"],
        required: true,
      },
      {
        id: "niche",
        label: "Your Niche",
        type: "text",
        placeholder: "e.g. Home office and productivity",
        required: true,
      },
      {
        id: "accountSize",
        label: "Account Size",
        type: "select",
        options: ["Under 1K followers", "1K-10K followers", "10K-100K followers", "100K+ followers"],
        required: true,
      },
    ],
    systemPrompt:
      "You are a social media growth expert specializing in hashtag strategy. You create balanced hashtag sets with a mix of niche, mid-tier, and broad hashtags that maximize discoverability based on account size.",
    promptTemplate:
      "Create a strategic hashtag set for {platform}.\n\nTopic: {topic}\nNiche: {niche}\nAccount size: {accountSize}\n\nProvide:\n- 5 niche-specific hashtags (under 100K posts)\n- 8 mid-tier hashtags (100K-1M posts)\n- 5 broad hashtags (1M+ posts)\n- 2 branded/community hashtags  \n- Brief explanation of the strategy\n- Best time to post for this content type",
  },
  {
    id: "twitter-thread-writer",
    name: "Twitter/X Thread Writer",
    tagline: "Threads that go viral and build followers",
    description:
      "Write engaging Twitter/X threads with hooks, value-packed tweets, and strong finishers.",
    category: "social",
    icon: AlignLeft,
    tier: "ai",
    tags: ["twitter", "x", "thread", "viral"],
    fields: [
      {
        id: "topic",
        label: "Thread Topic",
        type: "text",
        placeholder: "e.g. 10 lessons from building a 6-figure creator business",
        required: true,
      },
      {
        id: "audience",
        label: "Target Audience",
        type: "text",
        placeholder: "e.g. Aspiring online entrepreneurs",
        required: true,
      },
      {
        id: "tweetCount",
        label: "Thread Length",
        type: "select",
        options: ["5-7 tweets", "8-12 tweets", "13-20 tweets"],
        required: true,
      },
      {
        id: "style",
        label: "Writing Style",
        type: "select",
        options: ["Numbered list", "Storytelling", "How-to guide", "Controversy / Hot take", "Case study"],
        required: true,
      },
    ],
    systemPrompt:
      "You are a viral Twitter/X content creator. You write threads that consistently get retweeted, bookmarked, and drive follower growth. You use short punchy sentences, create open loops, and deliver genuine value.",
    promptTemplate:
      "Write a {tweetCount} Twitter/X thread.\n\nTopic: {topic}\nAudience: {audience}\nStyle: {style}\n\nRequirements:\n- Tweet 1: Killer hook (under 280 chars, creates FOMO or curiosity)\n- Main tweets: Short, punchy, one idea per tweet\n- Use numbers, formatting, and line breaks\n- Strategic open loops between tweets\n- Final tweet: CTA to follow + retweet the first tweet\n- Each tweet under 280 characters\n\nFormat as Tweet 1:, Tweet 2:, etc.",
  },
  {
    id: "tiktok-script-generator",
    name: "TikTok Script Generator",
    tagline: "Scripts designed for the For You Page",
    description:
      "Create high-retention TikTok scripts with hooks, storytelling arcs, and trending formats.",
    category: "social",
    icon: Video,
    tier: "ai",
    tags: ["tiktok", "short-form", "viral", "script"],
    fields: [
      {
        id: "concept",
        label: "Video Concept",
        type: "text",
        placeholder: "e.g. Day in my life as a full-time content creator",
        required: true,
      },
      {
        id: "duration",
        label: "Target Duration",
        type: "select",
        options: ["15-30 seconds", "30-60 seconds", "60-90 seconds", "3-minute video"],
        required: true,
      },
      {
        id: "format",
        label: "Video Format",
        type: "select",
        options: ["Talking to camera", "POV story", "Tutorial", "Trend remix", "Reaction / Commentary", "Educational"],
        required: true,
      },
      {
        id: "niche",
        label: "Your Niche",
        type: "text",
        placeholder: "e.g. Digital nomad lifestyle",
        required: true,
      },
    ],
    systemPrompt:
      "You are a TikTok content strategist who understands the algorithm, trending formats, and hook psychology. You write scripts that maximize watch time, completion rate, and shares.",
    promptTemplate:
      "Write a TikTok script for a {duration} {format} video.\n\nConcept: {concept}\nNiche: {niche}\n\nInclude:\n- Pattern-interrupt hook (first 2-3 seconds, text on screen)\n- Visual direction notes in [brackets]\n- Spoken narration\n- Strategic pauses and cuts\n- Loop-friendly ending that encourages rewatches\n- Suggested sound/trending audio note\n- On-screen text suggestions",
  },
  {
    id: "content-calendar-planner",
    name: "Content Calendar Planner",
    tagline: "A full month of content ideas in minutes",
    description:
      "Generate a structured 30-day content calendar with themes, formats, and posting cadence.",
    category: "social",
    icon: CalendarRange,
    tier: "ai",
    tags: ["calendar", "planning", "content strategy", "schedule"],
    fields: [
      {
        id: "niche",
        label: "Content Niche",
        type: "text",
        placeholder: "e.g. Personal finance for Gen Z",
        required: true,
      },
      {
        id: "platforms",
        label: "Platforms",
        type: "text",
        placeholder: "e.g. Instagram, TikTok, YouTube Shorts",
        required: true,
      },
      {
        id: "postsPerWeek",
        label: "Posts Per Week",
        type: "select",
        options: ["3 posts/week", "5 posts/week", "7 posts/week (daily)", "14 posts/week (2x daily)"],
        required: true,
      },
      {
        id: "goals",
        label: "Content Goals",
        type: "text",
        placeholder: "e.g. Build trust, grow to 10K, launch product in month 2",
        required: true,
      },
    ],
    systemPrompt:
      "You are a content strategist who builds data-driven content calendars for creators. You balance educational, entertaining, and promotional content using proven content mix frameworks.",
    promptTemplate:
      "Create a 4-week content calendar.\n\nNiche: {niche}\nPlatforms: {platforms}\nPosting frequency: {postsPerWeek}\nGoals: {goals}\n\nFor each week provide:\n- Weekly theme\n- Day-by-day content breakdown with: platform, format, topic, content angle\n- 1 pillar content piece + supporting posts\n- Engagement strategy (polls, Q&As, stories)\n- Weekly CTA focus\n\nAlso include: content pillars breakdown and monthly content mix percentage.",
  },

  // ── VIDEO & YOUTUBE ──────────────────────────────────────────────────────
  {
    id: "youtube-title-generator",
    name: "YouTube Title Generator",
    tagline: "High-CTR titles that get clicks",
    description:
      "Generate 10+ optimized YouTube titles using proven CTR formulas and psychological triggers.",
    category: "video",
    icon: Type,
    tier: "ai",
    tags: ["youtube", "title", "ctr", "seo"],
    fields: [
      {
        id: "topic",
        label: "Video Topic",
        type: "text",
        placeholder: "e.g. How I grew my YouTube to 100K subscribers in 6 months",
        required: true,
      },
      {
        id: "niche",
        label: "Channel Niche",
        type: "text",
        placeholder: "e.g. Creator economy and YouTube growth",
        required: true,
      },
      {
        id: "targetKeyword",
        label: "Target Keyword (optional)",
        type: "text",
        placeholder: "e.g. grow YouTube channel fast",
        required: false,
      },
    ],
    systemPrompt:
      "You are a YouTube title expert with deep knowledge of CTR optimization, the YouTube algorithm, and viewer psychology. You write titles that balance searchability with clickability.",
    promptTemplate:
      "Generate 12 high-CTR YouTube titles.\n\nTopic: {topic}\nChannel niche: {niche}\n{targetKeyword|Target keyword: {targetKeyword}}\n\nCreate titles using these proven formats:\n- How-to (2 titles)\n- Number list (2 titles)\n- Curiosity gap (2 titles)\n- Controversy / Hot take (2 titles)\n- Story / Personal (2 titles)\n- Search-optimized (2 titles)\n\nFor each title rate: Curiosity (1-10), SEO potential (1-10), and explain what psychological trigger it uses.",
  },
  {
    id: "youtube-description-generator",
    name: "YouTube Description Generator",
    tagline: "SEO-optimized descriptions that rank",
    description:
      "Create complete YouTube descriptions with keywords, chapters, links sections, and CTAs.",
    category: "video",
    icon: FileText,
    tier: "ai",
    tags: ["youtube", "description", "seo", "chapters"],
    fields: [
      {
        id: "videoTitle",
        label: "Video Title",
        type: "text",
        placeholder: "e.g. My Complete YouTube Growth Strategy (2025)",
        required: true,
      },
      {
        id: "videoSummary",
        label: "Video Summary",
        type: "textarea",
        rows: 3,
        placeholder: "Briefly describe what your video covers",
        required: true,
      },
      {
        id: "keywords",
        label: "Target Keywords",
        type: "text",
        placeholder: "e.g. youtube growth, youtube tips, grow youtube",
        required: true,
      },
      {
        id: "chapters",
        label: "Video Chapters (optional)",
        type: "textarea",
        rows: 3,
        placeholder: "e.g. 0:00 Intro, 1:30 Strategy #1, 4:20 Strategy #2...",
        required: false,
      },
    ],
    systemPrompt:
      "You are a YouTube SEO specialist who writes descriptions that rank in YouTube and Google search while maintaining natural readability and strong CTAs.",
    promptTemplate:
      "Write a complete YouTube description.\n\nTitle: {videoTitle}\nVideo content: {videoSummary}\nKeywords: {keywords}\n{chapters|Timestamps: {chapters}}\n\nInclude:\n- First 2-3 lines as a keyword-rich preview (shown before 'more')\n- Full video summary paragraph\n- Timestamp/chapter markers (if provided)\n- Three CTA sections: subscribe, related video, social links (use placeholder links)\n- Keyword tag cloud at the bottom\n- Total length: 400-600 words",
  },
  {
    id: "video-hook-generator",
    name: "Video Hook Generator",
    tagline: "Hooks that keep viewers watching past 30 seconds",
    description:
      "Generate powerful opening hooks for YouTube, TikTok, Reels, and Shorts that boost retention.",
    category: "video",
    icon: Zap,
    tier: "ai",
    tags: ["hook", "retention", "opening", "video"],
    fields: [
      {
        id: "videoTopic",
        label: "Video Topic",
        type: "text",
        placeholder: "e.g. Why most creators fail in their first year",
        required: true,
      },
      {
        id: "platform",
        label: "Platform",
        type: "select",
        options: ["YouTube (long-form)", "YouTube Shorts", "TikTok", "Instagram Reels", "Facebook / Meta"],
        required: true,
      },
      {
        id: "hookStyle",
        label: "Hook Style",
        type: "select",
        options: ["Curiosity gap", "Bold claim", "Relatable pain", "Shocking stat", "Story opener", "Contrarian take", "All styles"],
        required: true,
      },
    ],
    systemPrompt:
      "You are a video retention expert who studies viral content and understands the psychology of what makes viewers stay past the first 30 seconds. You write hooks that create irresistible curiosity or emotion.",
    promptTemplate:
      "Generate 8 video hooks for {platform}.\n\nTopic: {videoTopic}\nHook style: {hookStyle}\n\nFor each hook provide:\n- The spoken hook line (under 30 words)\n- On-screen text overlay suggestion\n- The psychological trigger it uses\n- Suggested B-roll or visual direction\n\nAlso suggest the best retention technique to use after each hook to maintain the viewer's interest.",
  },
  {
    id: "video-idea-generator",
    name: "Video Idea Generator",
    tagline: "Endless content ideas tailored to your niche",
    description:
      "Generate a pipeline of video ideas categorized by type, difficulty, and estimated performance.",
    category: "video",
    icon: Lightbulb,
    tier: "ai",
    tags: ["ideas", "brainstorm", "youtube", "content strategy"],
    fields: [
      {
        id: "channelNiche",
        label: "Channel Niche",
        type: "text",
        placeholder: "e.g. Personal development for young professionals",
        required: true,
      },
      {
        id: "audienceLevel",
        label: "Audience Level",
        type: "select",
        options: ["Beginners (new to the niche)", "Intermediate (familiar with basics)", "Advanced (experienced)", "Mixed audience"],
        required: true,
      },
      {
        id: "ideaCount",
        label: "Number of Ideas",
        type: "select",
        options: ["10 ideas", "20 ideas", "30 ideas", "50 ideas"],
        required: true,
      },
      {
        id: "avoidTopics",
        label: "Topics to Avoid (optional)",
        type: "text",
        placeholder: "e.g. Already covered: morning routines, journaling",
        required: false,
      },
    ],
    systemPrompt:
      "You are a YouTube growth strategist who generates content ideas that balance search demand, audience interest, and creator differentiation. You think across evergreen, trending, and authority-building content.",
    promptTemplate:
      "Generate {ideaCount} YouTube video ideas.\n\nChannel niche: {channelNiche}\nAudience level: {audienceLevel}\n{avoidTopics|Topics to avoid: {avoidTopics}}\n\nOrganize ideas into:\n- 40% Evergreen search-driven (with keyword)\n- 30% Trending / timely topics\n- 20% Storytelling / personal brand\n- 10% Controversial or bold takes\n\nFor each idea list: Title, Category, Search potential (Low/Med/High), Estimated difficulty to produce.",
  },
  {
    id: "thumbnail-concept-generator",
    name: "Thumbnail Concept Generator",
    tagline: "Thumbnail concepts that demand a click",
    description:
      "Generate detailed thumbnail concepts with text, colors, faces expressions, and composition.",
    category: "video",
    icon: LayoutTemplate,
    tier: "ai",
    tags: ["thumbnail", "youtube", "design", "ctr"],
    fields: [
      {
        id: "videoTitle",
        label: "Video Title",
        type: "text",
        placeholder: "e.g. I Quit My 9-5 to Make YouTube Full Time",
        required: true,
      },
      {
        id: "emotion",
        label: "Primary Emotion to Convey",
        type: "select",
        options: ["Shock / Surprise", "Curiosity / Mystery", "Success / Achievement", "Fear / Warning", "Excitement / Energy", "Relatability"],
        required: true,
      },
      {
        id: "channelStyle",
        label: "Channel Visual Style",
        type: "text",
        placeholder: "e.g. Bold colors, face close-up, minimal text",
        required: false,
      },
    ],
    systemPrompt:
      "You are a YouTube thumbnail design director who has studied thousands of high-CTR thumbnails and understands composition, color theory, and the visual psychology that drives clicks.",
    promptTemplate:
      "Generate 5 thumbnail concepts for this video.\n\nTitle: {videoTitle}\nPrimary emotion: {emotion}\n{channelStyle|Channel style: {channelStyle}}\n\nFor each concept describe:\n- Background: color/scene\n- Main element: person pose/expression or object\n- Text overlay: words + font weight + placement\n- Color scheme: 2-3 hex codes or color names\n- Composition split: how elements are arranged\n- Why it works: psychological analysis\n- Difficulty to create: Easy / Medium / Hard",
  },

  // ── SEO & CONTENT ────────────────────────────────────────────────────────
  {
    id: "meta-description-generator",
    name: "Meta Description Generator",
    tagline: "Meta descriptions that boost CTR in search results",
    description:
      "Write click-worthy meta descriptions under 160 characters that rank and drive traffic.",
    category: "seo",
    icon: Search,
    tier: "ai",
    tags: ["seo", "meta", "google", "search"],
    fields: [
      {
        id: "pageTitle",
        label: "Page / Blog Title",
        type: "text",
        placeholder: "e.g. The Complete Guide to Creator Monetization in 2025",
        required: true,
      },
      {
        id: "primaryKeyword",
        label: "Primary Keyword",
        type: "text",
        placeholder: "e.g. creator monetization",
        required: true,
      },
      {
        id: "pageContent",
        label: "Brief Page Summary",
        type: "textarea",
        rows: 2,
        placeholder: "What does the page cover? Who is it for?",
        required: true,
      },
    ],
    systemPrompt:
      "You are an SEO copywriter specializing in click-through rate optimization. You write meta descriptions that include the target keyword naturally, communicate clear value, and create enough curiosity to earn the click.",
    promptTemplate:
      "Write 5 meta description variations for this page.\n\nPage title: {pageTitle}\nPrimary keyword: {primaryKeyword}\nPage summary: {pageContent}\n\nFor each meta description:\n- Under 155 characters\n- Include primary keyword naturally\n- Clear value proposition\n- Soft CTA (Learn, Discover, Find out)\n- Rate: Keyword placement (1-10), Curiosity (1-10), Clarity (1-10)",
  },
  {
    id: "seo-blog-brief",
    name: "SEO Blog Brief",
    tagline: "Data-driven briefs that rank on page one",
    description:
      "Generate comprehensive SEO content briefs with structure, keywords, FAQs, and competitive insights.",
    category: "seo",
    icon: FileSearch,
    tier: "ai",
    tags: ["seo", "brief", "content strategy", "keywords"],
    fields: [
      {
        id: "targetKeyword",
        label: "Target Keyword",
        type: "text",
        placeholder: "e.g. best content calendar tools",
        required: true,
      },
      {
        id: "audience",
        label: "Target Audience",
        type: "text",
        placeholder: "e.g. Content managers at small businesses",
        required: true,
      },
      {
        id: "websiteNiche",
        label: "Website Niche",
        type: "text",
        placeholder: "e.g. B2B SaaS and content marketing",
        required: true,
      },
      {
        id: "contentGoal",
        label: "Content Goal",
        type: "select",
        options: ["Rank for informational keyword", "Capture commercial intent", "Build topical authority", "Drive email signups", "Generate leads"],
        required: true,
      },
    ],
    systemPrompt:
      "You are a senior SEO strategist who writes content briefs that lead to first-page rankings. You understand search intent, semantic SEO, content gaps, and E-E-A-T signals.",
    promptTemplate:
      "Create a comprehensive SEO content brief.\n\nTarget keyword: {targetKeyword}\nAudience: {audience}\nWebsite niche: {websiteNiche}\nContent goal: {contentGoal}\n\nInclude:\n- Search intent analysis (informational/commercial/navigational)\n- Recommended word count and content depth\n- H1 suggestion\n- Outline: H2s and H3s with keyword guidance\n- Secondary and LSI keywords to include\n- FAQ section (5-8 questions based on PAA)\n- Internal linking opportunities\n- CTA recommendations\n- E-E-A-T signals to demonstrate",
  },
  {
    id: "keyword-research-assistant",
    name: "Keyword Research Assistant",
    tagline: "Find the right keywords to target",
    description:
      "Generate keyword clusters, long-tail variations, and semantic keyword maps for any topic.",
    category: "seo",
    icon: Telescope,
    tier: "ai",
    tags: ["keywords", "seo", "research", "content"],
    fields: [
      {
        id: "seedKeyword",
        label: "Seed Keyword or Topic",
        type: "text",
        placeholder: "e.g. content marketing",
        required: true,
      },
      {
        id: "industry",
        label: "Industry / Niche",
        type: "text",
        placeholder: "e.g. B2B SaaS marketing",
        required: true,
      },
      {
        id: "intent",
        label: "Target Intent",
        type: "select",
        options: ["Informational (how-to, what is)", "Commercial (best, reviews, compare)", "Transactional (buy, hire, download)", "All intents"],
        required: true,
      },
    ],
    systemPrompt:
      "You are an SEO researcher with expertise in keyword clustering, search intent mapping, and content gap analysis. You identify high-opportunity keywords that balance search volume, competition, and business relevance.",
    promptTemplate:
      "Perform keyword research for this topic.\n\nSeed keyword: {seedKeyword}\nIndustry: {industry}\nTarget intent: {intent}\n\nProvide:\n- 5 primary keywords (head terms)\n- 15 long-tail keyword variations\n- 10 question-based keywords (how, why, what, when)\n- 5 comparison keywords (vs, alternative, best)\n- 3 keyword clusters with content strategy\n- Seasonal considerations\n- Quick win vs. competitive keyword split\n- Recommended content types for each cluster",
  },
  {
    id: "title-tag-optimizer",
    name: "Title Tag Optimizer",
    tagline: "SEO title tags that rank and get clicked",
    description:
      "Write optimized HTML title tags under 60 characters that include target keywords and drive CTR.",
    category: "seo",
    icon: Type,
    tier: "ai",
    tags: ["seo", "title tag", "google", "on-page"],
    fields: [
      {
        id: "pageContent",
        label: "Page Content Description",
        type: "textarea",
        rows: 2,
        placeholder: "What is this page about? What value does it offer?",
        required: true,
      },
      {
        id: "primaryKeyword",
        label: "Primary Keyword",
        type: "text",
        placeholder: "e.g. email marketing tools",
        required: true,
      },
      {
        id: "brandName",
        label: "Brand Name (optional)",
        type: "text",
        placeholder: "e.g. Creovate",
        required: false,
      },
    ],
    systemPrompt:
      "You are an on-page SEO expert who writes title tags that balance keyword placement, readability, and CTR. You understand power words, numbers, and click triggers that work in SERPs.",
    promptTemplate:
      "Write 8 optimized title tags.\n\nPage content: {pageContent}\nPrimary keyword: {primaryKeyword}\n{brandName|Brand: {brandName}}\n\nFor each title tag:\n- Under 60 characters (count shown)\n- Primary keyword included (ideally front-loaded)\n- Unique value proposition or differentiator\n- CTR trigger (number, year, power word)\n- Format: [Title] | [Character count] | [Includes keyword: Y/N]",
  },

  // ── REPURPOSING ──────────────────────────────────────────────────────────
  {
    id: "blog-to-social",
    name: "Blog to Social Posts",
    tagline: "Turn one blog into a week of social content",
    description:
      "Extract and reformat blog content into optimized posts for Instagram, LinkedIn, Twitter, and more.",
    category: "repurpose",
    icon: Repeat2,
    tier: "ai",
    tags: ["repurpose", "blog", "social media", "content"],
    fields: [
      {
        id: "blogContent",
        label: "Blog Post Content",
        type: "textarea",
        rows: 6,
        placeholder: "Paste your blog post content here (or a summary)",
        required: true,
      },
      {
        id: "platforms",
        label: "Target Platforms",
        type: "select",
        options: ["Instagram + LinkedIn + Twitter", "Instagram only", "LinkedIn only", "Twitter/X only", "All platforms (5+)"],
        required: true,
      },
      {
        id: "niche",
        label: "Your Niche",
        type: "text",
        placeholder: "e.g. Productivity and creator economy",
        required: true,
      },
    ],
    systemPrompt:
      "You are a content repurposing expert who knows how to adapt the same core idea for different platforms while maintaining the original message and optimizing for each platform's unique format and audience behavior.",
    promptTemplate:
      "Repurpose this blog post into social media content.\n\nNiche: {niche}\nTarget platforms: {platforms}\n\nBlog content:\n{blogContent}\n\nFor each platform create:\n- Platform-optimized post with correct format\n- Adapted tone and length\n- Platform-specific hashtags\n- CTA appropriate for platform\n- Visual content suggestion",
  },
  {
    id: "youtube-to-blog",
    name: "YouTube to Blog Post",
    tagline: "Transform video transcripts into rankable articles",
    description:
      "Convert YouTube video transcripts or descriptions into fully structured, SEO-optimized blog posts.",
    category: "repurpose",
    icon: Download,
    tier: "ai",
    tags: ["repurpose", "youtube", "blog", "seo"],
    fields: [
      {
        id: "transcript",
        label: "Video Transcript or Summary",
        type: "textarea",
        rows: 6,
        placeholder: "Paste the video transcript or a detailed summary",
        required: true,
      },
      {
        id: "targetKeyword",
        label: "Target SEO Keyword",
        type: "text",
        placeholder: "e.g. creator workflow tips",
        required: true,
      },
      {
        id: "blogStyle",
        label: "Blog Style",
        type: "select",
        options: ["Conversational keep video voice", "Formal editorial", "How-to tutorial", "Listicle format"],
        required: true,
      },
    ],
    systemPrompt:
      "You are a content strategist who specializes in converting video content into high-performing written content. You maintain the speaker's voice while optimizing for SEO and readability.",
    promptTemplate:
      "Transform this video content into an SEO-optimized blog post.\n\nTarget keyword: {targetKeyword}\nBlog style: {blogStyle}\n\nVideo content:\n{transcript}\n\nCreate:\n- SEO-optimized H1 title\n- Meta description (155 chars)\n- Full structured blog post with H2/H3 headings\n- Keyword naturally integrated\n- 'Key Takeaways' section\n- FAQ section (3-5 questions from video)\n- CTA to watch the original video",
  },
  {
    id: "podcast-to-newsletter",
    name: "Podcast to Newsletter",
    tagline: "Episode highlights your subscribers will love",
    description:
      "Turn podcast episode content into engaging newsletters with key insights, quotes, and CTAs.",
    category: "repurpose",
    icon: Inbox,
    tier: "ai",
    tags: ["podcast", "newsletter", "repurpose", "email"],
    fields: [
      {
        id: "episodeContent",
        label: "Episode Summary or Transcript",
        type: "textarea",
        rows: 5,
        placeholder: "Paste episode transcript, show notes, or detailed summary",
        required: true,
      },
      {
        id: "episodeTitle",
        label: "Episode Title",
        type: "text",
        placeholder: "e.g. Ep. 47: Building a 7-Figure Creator Business",
        required: true,
      },
      {
        id: "newsletterTone",
        label: "Newsletter Tone",
        type: "select",
        options: ["Personal & conversational", "Professional & editorial", "Educational & structured", "Story-driven"],
        required: true,
      },
    ],
    systemPrompt:
      "You are a newsletter writer and podcast content strategist. You extract the best insights, quotes, and actionable moments from podcast episodes and craft newsletters that make subscribers feel like they got the value without listening.",
    promptTemplate:
      "Create a newsletter episode recap.\n\nEpisode: {episodeTitle}\nTone: {newsletterTone}\n\nEpisode content:\n{episodeContent}\n\nNewsletter structure:\n- Subject line (3 options)\n- Preview text\n- Personal intro (2-3 sentences)\n- 3 key insights or takeaways (with context)\n- Best quote from episode\n- Episode summary (2 paragraphs)\n- CTA: listen to the episode\n- One bonus resource related to episode topic",
  },
  {
    id: "content-atomizer",
    name: "Content Atomizer",
    tagline: "One idea — ten pieces of content",
    description:
      "Atomize a single piece of content into 10+ formats across all platforms and content types.",
    category: "repurpose",
    icon: Zap,
    tier: "ai",
    tags: ["repurpose", "content strategy", "multi-channel", "atomize"],
    fields: [
      {
        id: "coreContent",
        label: "Core Content Piece",
        type: "textarea",
        rows: 4,
        placeholder: "Paste your long-form blog, video transcript, or podcast content",
        required: true,
      },
      {
        id: "contentGoal",
        label: "Primary Content Goal",
        type: "select",
        options: ["Build audience", "Generate leads", "Sell product/service", "Build authority", "Educate audience"],
        required: true,
      },
    ],
    systemPrompt:
      "You are a content atomization expert who understands how to break down a core content piece into multiple formats that each serve a unique purpose and platform while maintaining message consistency.",
    promptTemplate:
      "Atomize this content into 10 different formats.\n\nContent goal: {contentGoal}\n\nCore content:\n{coreContent}\n\nCreate:\n1. Twitter/X thread (8 tweets)\n2. Instagram carousel points (7 slides)\n3. LinkedIn post (300 words)\n4. Email newsletter section\n5. Short-form video script (60 sec)\n6. Blog subheading + intro paragraph\n7. Pinterest description\n8. YouTube community post\n9. Podcast talking points (5 bullets)\n10. Short quote graphic text\n\nFor each: explain which part of the original content it draws from.",
  },

  // ── EMAIL MARKETING ──────────────────────────────────────────────────────
  {
    id: "email-subject-line-generator",
    name: "Email Subject Line Generator",
    tagline: "Subject lines that get opened",
    description:
      "Generate high-performing email subject lines with preview text to maximize open rates.",
    category: "email",
    icon: Mail,
    tier: "ai",
    tags: ["email", "subject line", "open rate", "marketing"],
    fields: [
      {
        id: "emailTopic",
        label: "Email Topic",
        type: "text",
        placeholder: "e.g. Announcing my new content creation course",
        required: true,
      },
      {
        id: "audienceType",
        label: "Audience Type",
        type: "select",
        options: ["Cold list (don't know you)", "Warm list (engaged subscribers)", "Paying customers", "Lapsed subscribers", "New subscribers"],
        required: true,
      },
      {
        id: "emailGoal",
        label: "Email Goal",
        type: "select",
        options: ["Drive clicks to page", "Make a purchase", "Reply to email", "Share / refer", "Download resource"],
        required: true,
      },
    ],
    systemPrompt:
      "You are an email marketing specialist with expertise in deliverability and open rate optimization. You write subject lines using proven psychological triggers including curiosity, urgency, personalization, and benefit-forward messaging.",
    promptTemplate:
      "Generate 15 email subject lines with preview text.\n\nEmail topic: {emailTopic}\nAudience: {audienceType}\nGoal: {emailGoal}\n\nCreate 3 subject lines for each style:\n- Curiosity gap\n- Direct benefit\n- Fear/urgency\n- Personal/conversational\n- Number/specificity\n\nFor each include:\n- Subject line\n- Preview text (45 chars)\n- Open rate trigger used\n- Spam risk (Low/Med/High)",
  },
  {
    id: "welcome-email-sequence",
    name: "Welcome Email Sequence",
    tagline: "Onboard new subscribers and convert them fast",
    description:
      "Create a complete welcome email sequence that builds trust, delivers value, and drives conversions.",
    category: "email",
    icon: Inbox,
    tier: "ai",
    tags: ["email sequence", "welcome", "automation", "onboarding"],
    fields: [
      {
        id: "brand",
        label: "Brand / Creator Name",
        type: "text",
        placeholder: "e.g. The Creator Lab by Alex",
        required: true,
      },
      {
        id: "offerDescription",
        label: "What They Signed Up For",
        type: "text",
        placeholder: "e.g. Free content calendar template + newsletter",
        required: true,
      },
      {
        id: "mainOffer",
        label: "Main Offer to Promote",
        type: "text",
        placeholder: "e.g. $197 Content Creation Masterclass",
        required: true,
      },
      {
        id: "sequenceLength",
        label: "Sequence Length",
        type: "select",
        options: ["3 emails (3 days)", "5 emails (7 days)", "7 emails (14 days)"],
        required: true,
      },
    ],
    systemPrompt:
      "You are an email marketing strategist who builds high-converting welcome sequences. You understand the Know-Like-Trust framework and how to deliver value before making offers.",
    promptTemplate:
      "Write a {sequenceLength} welcome email sequence.\n\nBrand: {brand}\nSignup offer: {offerDescription}\nMain offer to sell: {mainOffer}\n\nFor each email provide:\n- Subject line + preview text\n- Send delay (Day X)\n- Full email body with:\n  * Personal opening\n  * Value content section\n  * Story or social proof element\n  * CTA (progressive commitment building toward main offer)\n- P.S. line\n\nProgression: Value → Value → Trust → Authority → Soft sell → Hard sell → Last chance",
  },
  {
    id: "cold-outreach-generator",
    name: "Cold Outreach Generator",
    tagline: "Cold emails that actually get responses",
    description:
      "Write personalized cold email scripts for partnerships, sponsorships, collaborations, and sales.",
    category: "email",
    icon: AtSign,
    tier: "ai",
    tags: ["cold email", "outreach", "partnerships", "sales"],
    fields: [
      {
        id: "senderContext",
        label: "Your Context",
        type: "text",
        placeholder: "e.g. Creator with 50K YouTube subscribers in the finance niche",
        required: true,
      },
      {
        id: "recipientContext",
        label: "Who You're Reaching Out To",
        type: "text",
        placeholder: "e.g. B2B SaaS company looking for YouTube influencer partnerships",
        required: true,
      },
      {
        id: "outreachGoal",
        label: "Outreach Goal",
        type: "select",
        options: ["Brand sponsorship / paid deal", "Content collaboration", "Guest podcast / interview", "Joint venture / affiliate", "Press coverage", "Job / freelance work"],
        required: true,
      },
      {
        id: "uniqueValue",
        label: "Your Unique Value",
        type: "text",
        placeholder: "e.g. 82% of my audience are decision-makers aged 28-45",
        required: true,
      },
    ],
    systemPrompt:
      "You are a professional outreach strategist who writes cold emails that get replies. You focus on recipient-first messaging, clear value propositions, and one simple CTA.",
    promptTemplate:
      "Write 3 cold email variations for this outreach.\n\nSender: {senderContext}\nRecipient: {recipientContext}\nGoal: {outreachGoal}\nUnique value: {uniqueValue}\n\nFor each email:\n- Subject line (under 50 chars)\n- Opening line (personalized, not generic)\n- Value-led body (3-5 sentences, no fluff)\n- Social proof sentence\n- One simple CTA\n- Under 150 words total\n\nAlso write a follow-up email for 3 days later if no reply.",
  },

  // ── BRAND & STRATEGY ─────────────────────────────────────────────────────
  {
    id: "brand-voice-generator",
    name: "Brand Voice Generator",
    tagline: "Define how your brand sounds across all content",
    description:
      "Develop a complete brand voice guide with tone descriptors, vocabulary, and communication principles.",
    category: "brand",
    icon: Mic,
    tier: "ai",
    tags: ["brand", "voice", "tone", "guidelines"],
    fields: [
      {
        id: "brandDescription",
        label: "Brand / Creator Description",
        type: "textarea",
        rows: 3,
        placeholder: "Describe your brand's mission, values, and what makes it unique",
        required: true,
      },
      {
        id: "audience",
        label: "Target Audience",
        type: "text",
        placeholder: "e.g. Ambitious entrepreneurs aged 25-40",
        required: true,
      },
      {
        id: "brands",
        label: "Brands You Admire (optional)",
        type: "text",
        placeholder: "e.g. Notion, Morning Brew, GaryVee",
        required: false,
      },
    ],
    systemPrompt:
      "You are a brand strategist and creative director who helps creators and businesses develop distinctive brand voices that resonate with their audience and differentiate from competitors.",
    promptTemplate:
      "Create a comprehensive brand voice guide.\n\nBrand: {brandDescription}\nAudience: {audience}\n{brands|Brands to draw inspiration from (not copy): {brands}}\n\nDeliver:\n- Brand voice in 4 words\n- Voice characteristics (6-8 adjectives with explanations)\n- Tone spectrum (varies by context: educational vs social vs sales)\n- Vocabulary guide (words to use / avoid)\n- 3 'We are / We are not' statements\n- Writing principles (5 rules)\n- Message examples: blog, social, email written in brand voice\n- Common content patterns to avoid",
  },
  {
    id: "tagline-generator",
    name: "Tagline Generator",
    tagline: "Short lines that stick in people's minds",
    description:
      "Generate memorable brand taglines and slogans across different styles and emotional approaches.",
    category: "brand",
    icon: Tag,
    tier: "ai",
    tags: ["tagline", "brand", "slogan", "copywriting"],
    fields: [
      {
        id: "brandName",
        label: "Brand Name",
        type: "text",
        placeholder: "e.g. Creovate",
        required: true,
      },
      {
        id: "brandDescription",
        label: "What Your Brand Does",
        type: "text",
        placeholder: "e.g. An all-in-one platform for content creators with AI tools",
        required: true,
      },
      {
        id: "brandValues",
        label: "Core Values",
        type: "text",
        placeholder: "e.g. Creativity, efficiency, creator independence",
        required: true,
      },
      {
        id: "style",
        label: "Style Preference",
        type: "select",
        options: ["Bold & Punchy", "Witty & Clever", "Aspirational & Inspiring", "Simple & Direct", "All styles"],
        required: true,
      },
    ],
    systemPrompt:
      "You are a brand copywriter who has crafted taglines for leading consumer brands. You understand alliteration, rhythm, double meanings, and the power of simplicity in taglines.",
    promptTemplate:
      "Generate 20 tagline options.\n\nBrand: {brandName}\nWhat it does: {brandDescription}\nCore values: {brandValues}\nStyle preference: {style}\n\nCreate taglines in these categories:\n- Action-oriented (5)\n- Benefit-focused (5)\n- Mission/purpose (5)\n- Clever/witty (5)\n\nFor each tagline: length in words, style category, and a brief note on what makes it work.\nHighlight your top 3 picks with reasoning.",
  },
  {
    id: "elevator-pitch-builder",
    name: "Elevator Pitch Builder",
    tagline: "Nail your pitch in 30 seconds or less",
    description:
      "Craft compelling elevator pitches for brands, startups, podcasts, collaborations, and investors.",
    category: "brand",
    icon: Target,
    tier: "ai",
    tags: ["pitch", "brand", "networking", "positioning"],
    fields: [
      {
        id: "whatYouDo",
        label: "What You / Your Brand Does",
        type: "textarea",
        rows: 2,
        placeholder: "e.g. I run a content creation agency specializing in SaaS brands",
        required: true,
      },
      {
        id: "audience",
        label: "Who You Serve",
        type: "text",
        placeholder: "e.g. Series A SaaS founders who need content that converts",
        required: true,
      },
      {
        id: "uniqueResult",
        label: "The Unique Result You Deliver",
        type: "text",
        placeholder: "e.g. We help SaaS brands go from 0 to 10K monthly blog visitors in 90 days",
        required: true,
      },
      {
        id: "pitchContext",
        label: "Pitch Context",
        type: "select",
        options: ["Investor / funding", "Potential client", "Networking event", "Podcast / media", "Social media bio", "Conference talk opening"],
        required: true,
      },
    ],
    systemPrompt:
      "You are a pitch coach and positioning expert. You craft crisp, memorable pitches that communicate what you do, who you serve, and why you're different — all in under 30 seconds.",
    promptTemplate:
      "Craft elevator pitches for this context: {pitchContext}\n\nWhat you do: {whatYouDo}\nTarget audience: {audience}\nUnique result: {uniqueResult}\n\nCreate 3 pitch versions:\n1. The 10-second version (one sentence)\n2. The 30-second version (3-4 sentences)\n3. The 60-second version (full story arc)\n\nFor each:\n- The pitch script\n- What objection it preemptively addresses\n- The hook that opens a conversation\n- Feedback on clarity and memorability",
  },
  {
    id: "value-proposition-creator",
    name: "Value Proposition Creator",
    tagline: "Articulate exactly why customers choose you",
    description:
      "Build a sharp value proposition statement using proven frameworks like the Value Proposition Canvas.",
    category: "brand",
    icon: BarChart3,
    tier: "ai",
    tags: ["value prop", "positioning", "marketing", "brand strategy"],
    fields: [
      {
        id: "product",
        label: "Product / Service / Channel",
        type: "text",
        placeholder: "e.g. A weekly newsletter on creator monetization",
        required: true,
      },
      {
        id: "customerProblem",
        label: "Core Customer Problem",
        type: "textarea",
        rows: 2,
        placeholder: "e.g. Creators don't know how to diversify their income beyond ad revenue",
        required: true,
      },
      {
        id: "yourSolution",
        label: "Your Solution / Approach",
        type: "textarea",
        rows: 2,
        placeholder: "e.g. We break down one new monetization strategy each week with step-by-step implementation",
        required: true,
      },
      {
        id: "competitors",
        label: "Main Alternatives / Competitors",
        type: "text",
        placeholder: "e.g. Generic business newsletters, creator courses",
        required: false,
      },
    ],
    systemPrompt:
      "You are a positioning strategist who applies frameworks from April Dunford, Geoffrey Moore, and the Value Proposition Canvas to help companies and creators articulate their unique value clearly and memorably.",
    promptTemplate:
      "Create a comprehensive value proposition framework.\n\nProduct/service: {product}\nCustomer problem: {customerProblem}\nYour solution: {yourSolution}\n{competitors|Alternatives: {competitors}}\n\nDeliver:\n- One-sentence value proposition (under 15 words)\n- Expanded value prop statement (50-75 words)\n- Positioned statement using 'For [who], [product], is [category] that [benefit], unlike [alternative]'\n- Top 3 unique differentiators\n- Emotional vs functional benefits breakdown\n- The customer's 'Before and After' states\n- Website hero copy suggestion (headline + subhead + CTA)",
  },

  // ── AI WORKSPACE ─────────────────────────────────────────────────────────
  {
    id: "prompt-optimizer",
    name: "Prompt Optimizer",
    tagline: "Turn weak prompts into powerful instructions",
    description:
      "Analyze and rewrite your AI prompts to get dramatically better outputs from any LLM.",
    category: "ai-ops",
    icon: WandSparkles,
    tier: "ai",
    tags: ["prompts", "ai", "optimization", "llm"],
    fields: [
      {
        id: "originalPrompt",
        label: "Your Current Prompt",
        type: "textarea",
        rows: 5,
        placeholder: "Paste the prompt you want to improve",
        required: true,
      },
      {
        id: "desiredOutput",
        label: "What You Want the AI to Produce",
        type: "text",
        placeholder: "e.g. A detailed, structured product comparison table",
        required: true,
      },
      {
        id: "targetModel",
        label: "Target AI Model",
        type: "select",
        options: ["GPT-4o / GPT-4.1", "Claude Sonnet / Opus", "Gemini Pro / Flash", "Llama / Open source", "Any model"],
        required: true,
      },
    ],
    systemPrompt:
      "You are an expert prompt engineer who understands advanced prompting techniques including chain-of-thought, few-shot prompting, role assignment, output formatting, and constraint specification. You analyze weak prompts and rewrite them to be significantly more effective.",
    promptTemplate:
      "Analyze and optimize this prompt for {targetModel}.\n\nOriginal prompt:\n{originalPrompt}\n\nDesired output: {desiredOutput}\n\nProvide:\n1. Diagnosis: What's weak about the original prompt (3-5 issues)\n2. Optimized prompt: Full rewritten version\n3. Techniques applied: List each improvement with explanation\n4. System prompt suggestion (if applicable)\n5. Few-shot example to add (if beneficial)\n6. Alternative approach: A second optimized version with different structure\n7. Tips for further refinement",
  },
  {
    id: "ai-writing-assistant",
    name: "AI Writing Assistant",
    tagline: "Intelligent editing and enhancement",
    description:
      "Improve, expand, condense, or change the tone of any text with AI-powered editing assistance.",
    category: "ai-ops",
    icon: Brain,
    tier: "ai",
    tags: ["editing", "rewriting", "ai", "writing"],
    fields: [
      {
        id: "inputText",
        label: "Text to Improve",
        type: "textarea",
        rows: 6,
        placeholder: "Paste the text you want to improve or transform",
        required: true,
      },
      {
        id: "action",
        label: "Action",
        type: "select",
        options: ["Improve clarity and flow", "Make more concise (50% shorter)", "Expand with more detail", "Change tone to formal", "Change tone to casual", "Fix grammar and style", "Make more persuasive", "Simplify for general audience"],
        required: true,
      },
      {
        id: "context",
        label: "Context (optional)",
        type: "text",
        placeholder: "e.g. This is for a professional LinkedIn post",
        required: false,
      },
    ],
    systemPrompt:
      "You are an expert editor and writing coach. You understand different writing styles, tones, and contexts. You improve text while maintaining the original meaning and the author's unique voice.",
    promptTemplate:
      "Perform this editing task: {action}\n\n{context|Context: {context}}\n\nOriginal text:\n{inputText}\n\nProvide:\n1. Edited version (clearly formatted)\n2. Key changes made (bullet list)\n3. Explanation of main improvements\n4. Optional: one more variation with different approach",
  },
  {
    id: "bulk-content-generator",
    name: "Bulk Content Generator",
    tagline: "Generate multiple content pieces in one run",
    description:
      "Generate multiple variations of headlines, captions, CTAs, or descriptions in a single prompt.",
    category: "ai-ops",
    icon: FolderKanban,
    tier: "ai",
    tags: ["bulk", "variations", "ai", "efficiency"],
    fields: [
      {
        id: "contentType",
        label: "Content Type",
        type: "select",
        options: ["Headlines / Titles", "CTA buttons", "Email subject lines", "Social media captions", "Ad headlines", "Product taglines", "Video title variations"],
        required: true,
      },
      {
        id: "baseContext",
        label: "Base Context",
        type: "textarea",
        rows: 3,
        placeholder: "Describe the product, service, or content you need variations for",
        required: true,
      },
      {
        id: "quantity",
        label: "Quantity",
        type: "select",
        options: ["10 variations", "20 variations", "30 variations", "50 variations"],
        required: true,
      },
      {
        id: "requirements",
        label: "Specific Requirements (optional)",
        type: "text",
        placeholder: "e.g. Under 60 chars, include keyword 'free', avoid exclamation marks",
        required: false,
      },
    ],
    systemPrompt:
      "You are a creative copywriter and content strategist who excels at generating high volumes of varied, high-quality content. You use different psychological triggers, formats, and angles to create genuinely distinct variations.",
    promptTemplate:
      "Generate {quantity} of {contentType}.\n\nContext: {baseContext}\n{requirements|Requirements: {requirements}}\n\nFor each variation:\n- Number it clearly\n- Ensure genuine variety (no repetitive templates)\n- Use different psychological angles: urgency, curiosity, benefit, social proof, emotion, logic\n- Note the primary angle used for each\n\nArrange from most conventional to most creative.",
  },
  {
    id: "ai-playground",
    name: "AI Playground",
    tagline: "Direct access to any AI model",
    description:
      "A free-form AI workspace with provider selection, model auto-fetch, and custom system prompts.",
    category: "ai-ops",
    icon: Sparkles,
    tier: "ai",
    tags: ["playground", "ai", "llm", "free-form"],
    fields: [
      {
        id: "systemPrompt",
        label: "System Prompt (optional)",
        type: "textarea",
        rows: 2,
        placeholder: "e.g. You are an expert marketing copywriter...",
        required: false,
        hint: "Sets the AI's role and behavior.",
      },
      {
        id: "message",
        label: "Your Message",
        type: "textarea",
        rows: 6,
        placeholder: "Ask anything or paste content to work with...",
        required: true,
      },
    ],
    systemPrompt: "",
    promptTemplate: "{message}",
  },
];

// ─── Helper Functions ─────────────────────────────────────────────────────────

export function getToolsByCategory(categoryId: string): CreatorTool[] {
  return creatorTools.filter((t) => t.category === categoryId);
}

export function getToolById(toolId: string): CreatorTool | undefined {
  return creatorTools.find((t) => t.id === toolId);
}

export function getCategoryById(categoryId: string): ToolCategory | undefined {
  return toolCategories.find((c) => c.id === categoryId);
}

export function searchTools(query: string): CreatorTool[] {
  const q = query.toLowerCase();
  return creatorTools.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.tagline.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.includes(q)) ||
      t.category.includes(q)
  );
}

// ─── Playground Presets ───────────────────────────────────────────────────────

export const aiPlaygroundPresets = [
  {
    title: "YouTube title pack",
    prompt: "Generate 10 high-CTR YouTube titles for a creator teaching productivity systems to freelancers.",
    provider: "openai" as ProviderId,
    model: "gpt-4.1-mini",
  },
  {
    title: "Instagram carousel outline",
    prompt: "Create a 7-slide Instagram carousel outline about avoiding creator burnout with a persuasive CTA.",
    provider: "anthropic" as ProviderId,
    model: "claude-3-5-sonnet-latest",
  },
  {
    title: "SEO blog brief",
    prompt: "Write a blog brief targeting the keyword 'creator workflow system' with sections, FAQs, and internal linking suggestions.",
    provider: "google" as ProviderId,
    model: "gemini-2.0-flash",
  },
] as const;

export const creatorModes = [
  {
    title: "Script studio",
    description: "Turn ideas into structured scripts, outlines, thumbnails, and scene beats.",
    icon: Mic,
  },
  {
    title: "Growth lab",
    description: "Spot patterns from your content and convert them into the next wave of experiments.",
    icon: LineChart,
  },
  {
    title: "Automation desk",
    description: "Stack reusable prompts, templates, and publishing routines around your personal workflow.",
    icon: Bot,
  },
];

// category tile data for landing page
export const toolGroups = toolCategories.map((cat) => ({
  title: cat.name,
  description: cat.description,
  icon: cat.icon,
  tools: getToolsByCategory(cat.id)
    .slice(0, 4)
    .map((t) => t.name),
}));

// Quick stats for dashboard
export const toolStats = {
  totalTools: creatorTools.length,
  categories: toolCategories.length,
  aiTools: creatorTools.filter((t) => t.tier === "ai").length,
  freeTools: creatorTools.filter((t) => t.tier === "free").length,
};

// Popular / featured tools for quick-launch
export const featuredTools = [
  "youtube-title-generator",
  "instagram-caption-writer",
  "blog-post-generator",
  "twitter-thread-writer",
  "seo-blog-brief",
  "content-atomizer",
  "video-hook-generator",
  "email-subject-line-generator",
].map((id) => creatorTools.find((t) => t.id === id)!).filter(Boolean);

export const providerDisplayNames: Record<string, string> = {
  puter: "Puter (Free)",
  openai: "OpenAI",
  anthropic: "Anthropic",
  google: "Google Gemini",
  groq: "Groq",
  mistral: "Mistral AI",
};

// Link 2 icon — used in a few repurpose tools
export { Link2, Globe, TrendingUp };
