import { ArticleItem } from "@/lib/types";

export interface SkillItem {
  name: string;
  url: string;
  iconSlug?: string;
  category: string;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  roleType: "Full-time" | "Internship" | "Contract" | "Student / Freelance";
  company: string;
  companyUrl: string;
  period: string;
  isCurrent?: boolean;
  description: string;
  iconType: "security" | "code" | "cloud";
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "CTF Competition" | "Certification" | "Workshop";
  badgeText: string;
  description: string;
  imagePreview?: string;
  pdfUrl?: string;
}

export interface WriteupItem {
  id: string;
  slug: string;
  title: string;
  competition: string;
  team: string;
  year: string;
  category: "Web Exploitation" | "Cryptography" | "Reverse Engineering" | "Forensics" | "Full CTF Writeup";
  tags: string[];
  summary: string;
  fileUrl?: string;
  fileName?: string;
  challengesSolved: {
    name: string;
    category: string;
    points: number;
    description: string;
    flagSample?: string;
  }[];
}

export const PERSONAL_INFO = {
  name: "Parama Widyadhana Putra Arif",
  alias: "a.k.a rawidya • param",
  avatar: "https://i.pinimg.com/1200x/9a/f6/ef/9af6efffe921d0df3714ae4db543d4a8.jpg",
  email: "paramawidyaputraarif@gmail.com",
  role: "Cyber Security & Pentesting Enthusiast | Web Developer",
  location: "Surabaya, Indonesia",
  school: "SMK Negeri 1 Surabaya",
  bio: {
    intro: "Cyber Security enthusiast and aspiring Penetration Tester. Experienced in",
    highlight1: "Web Application Security",
    middle1: ", active CTF player solving challenges in",
    highlight2: "Offensive Security",
    middle2: ", and proficient in modern web development with",
    highlight3: "Laravel, Python & Cloud",
    outro: "technologies. Always learning and building.",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/parama-widyadhana-putra-arif-801583384/",
    github: "https://github.com/rawidya",
    instagram: "https://www.instagram.com/rawidyadhana/",
    twitter: "https://x.com/rawidya",
  },
};
//skill category biar gk lupa
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Language",
    skills: [
      { name: "Python", url: "https://www.python.org", category: "lang", iconSlug: "python" },
      { name: "PHP", url: "https://www.php.net", category: "lang", iconSlug: "php" },
      { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", category: "lang", iconSlug: "javascript" },
      { name: "HTML / CSS", url: "https://developer.mozilla.org/en-US/docs/Web/HTML", category: "lang", iconSlug: "html" },
    ],
  },
  {
    title: "Framework and Library",
    skills: [
      { name: "Laravel", url: "https://laravel.com", category: "framework", iconSlug: "laravel" },
      { name: "Vue JS", url: "https://vuejs.org", category: "framework", iconSlug: "vue" },
      { name: "Filament PHP", url: "https://filamentphp.com", category: "framework", iconSlug: "filament" },
      { name: "Blade", url: "https://laravel.com/docs/blade", category: "framework", iconSlug: "laravel" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com", category: "framework", iconSlug: "tailwind" },
      { name: "Next JS", url: "https://nextjs.org", category: "framework", iconSlug: "nextjs" },
    ],
  },
  {
    title: "DBMS",
    skills: [
      { name: "MySQL", url: "https://www.mysql.com", category: "db", iconSlug: "mysql" },
      { name: "MongoDB", url: "https://www.mongodb.com", category: "db", iconSlug: "mongodb" },
      { name: "PostgreSQL", url: "https://www.postgresql.org", category: "db", iconSlug: "postgresql" },
    ],
  },
  {
    title: "Red Team & Cyber Security",
    skills: [
      { name: "Kali Linux", url: "https://www.kali.org", category: "security", iconSlug: "kali" },
      { name: "Burp Suite", url: "https://portswigger.net/burp", category: "security", iconSlug: "burpsuite" },
      { name: "Nmap", url: "https://nmap.org", category: "security", iconSlug: "nmap" },
      { name: "Wireshark", url: "https://www.wireshark.org", category: "security", iconSlug: "wireshark" },
      { name: "Metasploit", url: "https://www.metasploit.com", category: "security", iconSlug: "metasploit" },
      { name: "CTF Exploitation", url: "https://github.com/rawidya/Writeup-CTF", category: "security", iconSlug: "security" },
    ],
  },
  {
    title: "Tools & Workspace",
    skills: [
      { name: "VS Code", url: "https://code.visualstudio.com", category: "tools", iconSlug: "vscode" },
      { name: "Postman", url: "https://www.postman.com", category: "tools", iconSlug: "postman" },
      { name: "Figma", url: "https://www.figma.com", category: "tools", iconSlug: "figma" },
      { name: "Jira / Git Workflow", url: "https://github.com/rawidya/simulasi-git-workflow", category: "tools", iconSlug: "git" },
    ],
  },
  {
    title: "Operating System",
    skills: [
      { name: "Linux", url: "https://www.kernel.org", category: "os", iconSlug: "linux" },
      { name: "Windows", url: "https://www.microsoft.com/windows", category: "os", iconSlug: "windows" },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    title: "Finalis Capture The Flag - Arkavidia 10.0",
    issuer: "Institut Teknologi Bandung (ITB) & HMIF ITB",
    date: "2025 / 2026",
    category: "CTF Competition",
    badgeText: "Finalist",
    description:
      "Awarded as Finalist in the national Capture The Flag (CTF) competition Arkavidia 10.0 hosted by Informatics and IT Festival, Institut Teknologi Bandung (ITB).",
    imagePreview: "/sertk.png",
  },
  {
    id: "ach-2",
    title: "Finalis Jatim Cybersecurity Competition (JCC) 2025",
    issuer: "Diskominfo Provinsi Jawa Timur",
    date: "2025",
    category: "CTF Competition",
    badgeText: "Finalist",
    description:
      "Official Finalist in Jatim Cybersecurity Competition 2025 held by Dinas Komunikasi dan Informatika Provinsi Jawa Timur with certified BSSN electronic verification.",
    imagePreview: "/sertif (3).png",
  },
  {
    id: "ach-3",
    title: "Kenal Profesi Cyber Security Engineer",
    issuer: "Latihacks",
    date: "June 14, 2025",
    category: "Certification",
    badgeText: "Certified",
    description:
      "Successfully completed the Cyber Security Engineer professional program by Latihacks covering industry fundamentals, threat analysis, and pentesting roles.",
    imagePreview: "/sertif (1).png",
  },
  {
    id: "ach-4",
    title: "Cyber Security Workshop: Behind Enemy Lines",
    issuer: "Universitas Narotama (FASILKOM & HIMAILKOM)",
    date: "May 1, 2025",
    category: "Workshop",
    badgeText: "Participant",
    description:
      "Intensive offensive security workshop themed 'Behind enemy lines: Memasuki dunia sang Penyerang!' focusing on attack vectors and security defense.",
    imagePreview: "/sertif (2).png",
  },
  {
    id: "ach-5",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services (AWS)",
    date: "2026",
    category: "Certification",
    badgeText: "Cloud Certified",
    description:
      "Comprehensive cloud foundational credential covering AWS Cloud architecture, IAM security, compute, networking, and billing.",
    pdfUrl: "/aws cloud.pdf",
  },
  {
    id: "ach-6",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    date: "2026",
    category: "Certification",
    badgeText: "Certified",
    description:
      "Structured certification in web standards, semantic HTML5, CSS responsive layouting, and modern web architecture.",
    pdfUrl: "/Dasar Pemograman Web.pdf",
  },
  {
    id: "ach-7",
    title: "Financial Literacy Certification",
    issuer: "Certified Education",
    date: "2026",
    category: "Certification",
    badgeText: "Certified",
    description:
      "Foundational program covering financial literacy, budgeting, and asset management.",
    pdfUrl: "/Financial literacy.pdf",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    title: "IT Security and Content Creator",
    roleType: "Internship",
    company: "SLASH GROUP",
    companyUrl: "https://www.linkedin.com/company/slash-group/",
    period: "Aug 2026 - Present",
    isCurrent: true,
    description:
      "Working as IT Security intern and content creator at SLASH GROUP, focusing on security assessment, vulnerability research, and creating content.",
    iconType: "security",
  },
];

export interface EducationItem {
  id: string;
  school: string;
  schoolUrl: string;
  degree: string;
  grade: string;
  period: string;
  isCurrent: boolean;
  description: string;
  skills: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-1",
    school: "SMK Negeri 1 Surabaya",
    schoolUrl: "https://www.smkn1surabaya.sch.id",
    degree: "Computer Software Engineering",
    grade: "XII",
    period: "2024 - Present",
    isCurrent: true,
    description:
      "During my studies in SMKN 1 Surabaya where I learn software engineering — HTML, CSS, JavaScript, PHP, Laravel, basic networking, and many more. Now I also learn to be a pentester.",
    skills: ["Front-End Development", "English"],
  },
];

export const WRITEUPS: WriteupItem[] = [
  {
    id: "wu-1",
    slug: "wreck-it-7-writeup",
    title: "Write Up Wreck-It 7.0 CTF - PS HTS Manggil Sayang",
    competition: "Wreck-It 7.0 Capture The Flag",
    team: "PS - HTS MANGGIL SAYANG",
    year: "2026",
    category: "Full CTF Writeup",
    tags: ["CTF", "Web Exploitation", "Forensics", "Cryptography", "Reverse Engineering"],
    summary:
      "Official team writeup for Wreck-It 7.0 CTF by team 'PS - HTS MANGGIL SAYANG'. Complete technical breakdown of solved challenges across web, forensics, crypto, and binary analysis.",
    fileUrl: "/PS - HTS MANGGIL SAYANG_Write Up Wreck-It 7.0.pdf",
    fileName: "PS - HTS MANGGIL SAYANG_Write Up Wreck-It 7.0.pdf",
    challengesSolved: [
      {
        name: "Web: Broken Session & Auth Bypass",
        category: "Web Exploitation",
        points: 450,
        description: "Exploiting weak token signature and manipulating cookie payloads to achieve unauthorized administrator privileges.",
        flagSample: "WRECKIT7{byp4ss_4uth_s3ss10n_succ3ss}",
      },
      {
        name: "Forensics: Hidden in Network Stream",
        category: "Forensics",
        points: 350,
        description: "Reconstructing fragmented TCP packets from pcap captures to extract embedded malicious payload and confidential data.",
        flagSample: "WRECKIT7{pcap_str3am_r3c0nstruction}",
      },
      {
        name: "Crypto: Broken RSA Padding",
        category: "Cryptography",
        points: 400,
        description: "Exploiting small public exponent and Wiener's attack to factorize RSA modulus and recover plaintext secret.",
        flagSample: "WRECKIT7{sm4ll_e_rs4_cr4ck3d}",
      },
    ],
  },
  {
    id: "wu-2",
    slug: "jcc-2026-writeup",
    title: "Write Up JCC 2026 - Kata Mama Coba Aja",
    competition: "Jatim Cybersecurity Competition 2026 (JCC 2026)",
    team: "Kata Mama Coba Aja",
    year: "2026",
    category: "Full CTF Writeup",
    tags: ["JCC 2026", "Diskominfo Jatim", "Web", "Pwn", "CTF"],
    summary:
      "Competition writeup for Jatim Cybersecurity Competition 2026. Detailed methodology for reverse engineering obfuscated targets and web vulnerability discovery.",
    fileUrl: "/WU_kata_mama__coba_aja_JCC2026.pdf",
    fileName: "WU_kata_mama__coba_aja_JCC2026.pdf",
    challengesSolved: [
      {
        name: "Web: Insecure Deserialization & RCE",
        category: "Web Exploitation",
        points: 500,
        description: "Leveraging object injection in PHP backend framework to achieve remote code execution on the target server.",
        flagSample: "JCC2026{d3s3r1al1zation_rc3_pwn3d}",
      },
      {
        name: "Rev: Android APK Decompilation",
        category: "Reverse Engineering",
        points: 400,
        description: "Analyzing smali code and deobfuscating encrypted strings to recover hardcoded authentication master key.",
        flagSample: "JCC2026{4pk_r3v_k3y_r3c0v3r3d}",
      },
    ],
  },
  {
    id: "wu-3",
    slug: "jcc-2025-writeup",
    title: "Write Up JCC 2025 - Pemuda Sintaks 1",
    competition: "Jatim Cybersecurity Competition 2025 (JCC 2025)",
    team: "Pemuda Sintaks 1",
    year: "2025",
    category: "Full CTF Writeup",
    tags: ["JCC 2025", "Finalist", "Diskominfo", "CTF Writeup"],
    summary:
      "Finalist writeup for Jatim Cybersecurity Competition 2025 by team 'Pemuda Sintaks 1'. Strategies and solutions that led to the championship finals in Surabaya.",
    fileUrl: "/WriteUp_Pemuda Sintaks 1_JCC2025.docx",
    fileName: "WriteUp_Pemuda Sintaks 1_JCC2025.docx",
    challengesSolved: [
      {
        name: "Web: SQLi to Database Dump",
        category: "Web Exploitation",
        points: 350,
        description: "Error-based and boolean-blind SQL injection bypassing WAF filters to extract system users.",
        flagSample: "JCC2025{sqli_bl1nd_f1lt3r_p4ss}",
      },
      {
        name: "Misc: Steganography & Audio Spectrogram",
        category: "Forensics / Misc",
        points: 250,
        description: "Extracting hidden Morse code and frequency spikes from audio files using Audacity spectral analysis.",
        flagSample: "JCC2025{sp3ctr0gr4m_m0rs3_s0lv3d}",
      },
    ],
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: "art-1",
    slug: "ctf-web-exploitation-methodology",
    title: "My Web Exploitation Methodology in CTF Competitions",
    date: "Aug 2025",
    readTime: "7 min read",
    summary:
      "A structured breakdown of my approach to Web Exploitation challenges — from recon and parameter fuzzing to chained vulnerabilities and flag extraction.",
    tags: ["CTF", "Web Exploitation", "Methodology", "Pentesting"],
    content: [
      "Web exploitation challenges in CTF competitions test your ability to find and abuse misconfigurations, weak authentication, injection vulnerabilities, and broken access controls under time pressure. Over the past year competing in Arkavidia 10.0 (ITB) and JCC 2025 & 2026, I've developed a repeatable methodology.",
      "Phase 1 — Recon & Enumeration: I always start with directory brute-forcing using tools like ffuf and dirsearch. Understanding the tech stack (checking X-Powered-By headers, cookie names, and framework hints) guides which payloads I try first.",
      "Phase 2 — Parameter Discovery: Hidden parameters are the backbone of many web CTF challenges. I use Arjun for GET/POST parameter fuzzing and supplement with manual inspection of JavaScript files.",
      "Phase 3 — Injection Testing: For any input that reflects back or interacts with a backend, I test for SQLi (error-based, blind boolean, time-based), SSTI (Jinja2, Twig), SSRF, and command injection.",
      "Phase 4 — Authentication Attacks: Weak JWT secrets, cookie tampering, and broken session handling are common CTF staples. I use jwt_tool for JWT analysis and Burp's repeater to manually fuzz authentication endpoints.",
      "The most important lesson: don't tunnel-vision on one attack. Stay systematic, annotate every finding, and correlate behaviors across pages. A parameter that seems harmless in isolation might be the key when combined with another endpoint.",
    ],
  },
  {
    id: "art-2",
    slug: "laravel-security-best-practices",
    title: "Securing Laravel Applications: What Devs Often Miss",
    date: "Jun 2025",
    readTime: "5 min read",
    summary:
      "Lessons from building and auditing Laravel applications — covering CSRF, mass assignment, debug mode exposures, and API token security.",
    tags: ["Laravel", "PHP", "Web Security", "Backend"],
    content: [
      "Laravel is a powerful framework with great security defaults — but misconfiguration and careless developer habits can introduce critical vulnerabilities. Having built several Laravel applications and studied CTF web challenges that target PHP frameworks, here are the most common pitfalls I encounter.",
      "1. Exposed .env Files: Never deploy without ensuring `.env` is blocked at the web server level. If Nginx isn't configured properly, an attacker can simply visit `/.env` to retrieve database credentials, APP_KEY, and more.",
      "2. Mass Assignment Vulnerabilities: Laravel's Eloquent ORM allows bulk-filling model attributes. Without properly defining `$fillable` or `$guarded`, users can inject arbitrary fields (including `is_admin: true`) in POST requests.",
      "3. Debug Mode in Production: `APP_DEBUG=true` in production is catastrophic. It exposes stack traces, environment variables, and full file paths — all goldmine information for an attacker.",
      "4. SQL Injection via Raw Queries: Eloquent's query builder is injection-safe when used correctly. But raw DB::statement() or DB::select() calls with user-provided variables without binding are still dangerous.",
      "The fix is simple: follow the principle of least privilege, always use environment-specific configs, and run periodic dependency audits with `composer audit`. Security is not a feature — it's a baseline.",
    ],
  },
  {
    id: "art-3",
    slug: "aws-cloud-security-notes",
    title: "AWS Cloud Security: Key Concepts from My Practitioner Journey",
    date: "Mar 2026",
    readTime: "4 min read",
    summary:
      "Notes from earning the AWS Cloud Practitioner credential — focusing on IAM, shared responsibility, and common misconfigurations attackers exploit.",
    tags: ["AWS", "Cloud Security", "IAM", "Certification"],
    content: [
      "After completing the AWS Cloud Practitioner Essentials certification, I wanted to document the security concepts that I found most relevant from a penetration testing perspective.",
      "The Shared Responsibility Model is fundamental: AWS secures the infrastructure, you secure everything you put on it. This distinction matters enormously — S3 buckets, EC2 security groups, and RDS access controls are all your responsibility.",
      "IAM (Identity and Access Management) is the crown jewel of AWS security. Misconfigured IAM roles — especially overly permissive policies or publicly assumable roles — are a leading cause of cloud breaches. The principle of least privilege must be enforced at every level.",
      "S3 Bucket Misconfigurations: Public S3 buckets are a classic finding in bug bounties and CTF cloud challenges. Always ensure Block Public Access is enabled and verify bucket policies don't allow s3:GetObject to '*'.",
      "The security knowledge from cloud certification translates directly into understanding what attackers look for when targeting cloud-hosted applications. Every misconfiguration is a potential attack surface.",
    ],
  },
];
