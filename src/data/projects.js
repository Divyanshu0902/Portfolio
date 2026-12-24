/**
 * Central project catalog for the portfolio.
 * Add, edit, or reorder entries here to update the Projects section.
 *
 * Fields:
 * - id: unique slug (also selects the minimal domain icon in ProjectCard)
 * - index: two-digit display index (e.g., '01')
 * - title: repository / project display name
 * - category: concise label (e.g., Desktop App, Developer Tool, Backend API)
 * - description: factual summary grounded in repository documentation
 * - tags: verified technologies used in the project
 * - githubUrl: GitHub repository URL (required)
 * - liveUrl: optional verified homepage / deployment URL
 * - image: optional future screenshot path (omitted in V1 for image-free design)
 */
export const projects = [
  {
    id: 'duoaudio',
    index: '01',
    title: 'DuoAudio',
    category: 'Desktop App · Windows',
    description:
      'Windows desktop utility that streams system audio simultaneously to two Bluetooth headphones or earbuds with low latency, automatic device routing, speaker muting, and system tray support.',
    tags: ['JavaScript', 'Electron', 'React', 'Vite', 'WASAPI'],
    githubUrl: 'https://github.com/Divyanshu0902/DuoAudio',
    liveUrl: 'https://getduoaudio.pages.dev/',
    image: null,
  },
  {
    id: 'videotube',
    index: '02',
    title: 'VideoTube',
    category: 'Backend API · REST',
    description:
      'REST API backend for video hosting and streaming built with Node.js, Express, and MongoDB, supporting JWT access/refresh token authentication, Multer and Cloudinary media uploads, and aggregation pipelines.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Cloudinary', 'JWT'],
    githubUrl: 'https://github.com/Divyanshu0902/VideoTube',
    image: null,
  },
  {
    id: 'trailo',
    index: '03',
    title: 'Trailo',
    category: 'Developer Tool · Web',
    description:
      'Local-first tool for exploring unfamiliar codebases through AST dependency graphs, directory cluster views, a read-only source viewer, and a grounded AI assistant with validated line citations.',
    tags: ['JavaScript', 'React', 'Vite', 'Express', 'React Flow', 'Gemini API'],
    githubUrl: 'https://github.com/Divyanshu0902/Trailo',
    image: null,
  },
  {
    id: 'momentum',
    index: '04',
    title: 'Momentum',
    category: 'Desktop App · Windows 11',
    description:
      'Local-first productivity app for study session tracking and focus telemetry, featuring Pomodoro and stopwatch timers, an always-on-top floating widget, task boards, analytics charts, and offline SQLite storage.',
    tags: ['C++20', 'Qt 6', 'SQLite', 'CMake'],
    githubUrl: 'https://github.com/Divyanshu0902/Momentum',
    image: null,
  },
];
