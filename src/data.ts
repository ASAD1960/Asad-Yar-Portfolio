export const resumeReady = false; // set true after adding public/resume.pdf
export const email = 'asadwatto47@gmail.com';
export const github = 'https://github.com/ASAD1960';
export const linkedin = 'https://linkedin.com/in/asad-yar-692862339';
export type Project = { name: string; kind: string; stack: string; text: string; repo: string; live?: string };
const gh = (r: string) => `${github}/${r}`;
export const projects: Project[] = [
 { name: 'TERRAVANT', kind: 'AI agriculture platform', stack: 'React, TypeScript, FastAPI, PostgreSQL, ONNX Runtime, Scikit-learn', text: 'Crop recommendations, yield prediction, plant and cotton disease detection, role-based access and analytics.', repo: gh('TERRAVANT'), live: 'https://terravant.vercel.app' },
 { name: 'AEGIS', kind: 'Self-learning AI agent', stack: 'Python, FastAPI, Next.js, React, TypeScript', text: 'LLM integration, persistent memory, automated tool execution, feedback and benchmarking.', repo: gh('AEGIS'), live: 'https://aegis-cyan-phi.vercel.app' },
 { name: 'MediCore', kind: 'Hospital and clinic management', stack: 'React, TypeScript, Vite, Express.js, Prisma, PostgreSQL', text: 'Patients, doctors, appointments and prescriptions, with JWT, Argon2, analytics and organization-scoped access.', repo: gh('MediCore'), live: 'https://medicore-snowy.vercel.app/login' },
 { name: 'SEAQ', kind: 'Independent search engine', stack: 'Python, Next.js, TypeScript', text: 'Web crawling, custom indexing, BM25, TF-IDF, PageRank and semantic search.', repo: gh('SEAQ') },
 { name: 'SentinelX', kind: 'Security event intelligence', stack: 'Python, Tkinter, SQLite', text: 'Log analysis, suspicious activity detection, IP risk ranking, charts and PDF/CSV reports.', repo: gh('SentinelX') },
 { name: 'Campus-Loop', kind: 'Campus marketplace', stack: 'Next.js, React, Supabase, PostgreSQL, Tailwind CSS', text: 'A campus-only marketplace, built collaboratively in a three-member team.', repo: 'https://github.com/campusloopcuiatd-create/campuloop', live: 'https://campusloop-fyp.vercel.app/login' },
 { name: 'File Integrity Monitor', kind: 'Desktop security tool', stack: 'Python, Tkinter, SHA-256, HMAC, SQLite', text: 'Baseline verification, integrity monitoring, scan history and CSV reports.', repo: gh('File-Integrity-Monitor') },
];
export const skills: [string, string][] = [
 ['Programming', 'Python, JavaScript, TypeScript, SQL'], ['Frontend', 'React, Next.js, HTML, CSS'], ['Backend', 'FastAPI, Express.js, REST APIs'], ['Databases', 'PostgreSQL, SQLite, Prisma'],
 ['AI and machine learning', 'Scikit-learn, ONNX Runtime, LLM integration, semantic search, BM25, TF-IDF, PageRank'],
 ['Cybersecurity', 'Security fundamentals, authentication, password hashing, file integrity monitoring, security event analysis, API security'], ['Tools', 'Git, GitHub, Vercel, Node.js, npm'],
];
export const certs: [string, string, string?][] = [
 ['Getting Started with Cybersecurity', 'IBM SkillsBuild', 'https://www.credly.com/badges/84e1c03d-a080-434a-a2ea-0989a177e5e0'],
 ['Innovating with Google Cloud AI', 'Simplilearn SkillUp', 'https://certificates.simplicdn.net/share/10935132_11290612_1792833340871.pdf'],
 ['Ethical Hacking Basics', 'Simplilearn', 'https://drive.google.com/file/d/10-bJXcQqW7FdSJ664wDHJucTTG2qcoSA/view?usp=sharing'],
 ['Software Engineering Job Simulation', 'HPE, Forage'], ['Cybersecurity Job Simulation', 'Mastercard, Forage'],
];
