import React from 'react';

// Generic Icon Props
type IconProps = React.SVGProps<SVGSVGElement>;

export const LogoIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

export const ReactIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 113 100" fill="currentColor" {...props}>
    <ellipse rx="55" ry="20" cy="50" cx="56.5"></ellipse>
    <ellipse rx="55" ry="20" cy="50" cx="56.5" transform="rotate(60 56.5 50)"></ellipse>
    <ellipse rx="55" ry="20" cy="50" cx="56.5" transform="rotate(120 56.5 50)"></ellipse>
    <circle r="10" cy="50" cx="56.5" fill="#121212"></circle>
  </svg>
);

export const TypeScriptIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path fill="#007ACC" d="M0 0h128v128H0z"></path>
    <path fill="#fff" d="M23.111 23.111h81.778v81.778H23.111z"></path>
    <path fill="#007ACC" d="M91.333 43.167L64 70.5l-4.5-4.5-22.667 22.667h67.167v-34l-12.667-11.5z"></path>
    <path fill="#fff" d="M66.667 91.333V43.167h18.833L98 55.667V40.5H54v50.833h44V78.667L85.5 91.333z"></path>
  </svg>
);

export const TailwindIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M64 128c35.346 0 64-28.654 64-64S99.346 0 64 0 0 28.654 0 64s28.654 64 64 64z" fill="#38BDF8"></path>
    <path d="M41.838 53.602c8.257 0 13.91-2.934 18.293-9.923 4.384-6.988 5.405-16.712 5.405-16.712s1.467 9.479-2.934 16.712c-4.392 7.234-9.743 9.923-18.04 9.923-11.71 0-18.293-8.257-18.293-18.04 0-9.782 6.583-18.04 18.293-18.04 11.455 0 16.712 5.648 16.712 12.582" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M86.162 76.398c-8.257 0-13.91 2.934-18.293 9.923-4.384 6.988-5.405 16.712-5.405 16.712s-1.467-9.479 2.934-16.712c4.392-7.234 9.743-9.923 18.04-9.923 11.71 0 18.293 8.257 18.293 18.04 0 9.782-6.583 18.04-18.293 18.04-11.455 0-16.712-5.648-16.712-12.582" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

export const GeminiIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.84 14.28L12 14.8l-2.84 1.48c-.6.31-1.32-.19-1.25-.88l.89-3.2L6.1 9.48c-.5-.49-.23-1.34.45-1.42l3.22-.1 1.57-2.92c.29-.55 1.15-.55 1.44 0l1.57 2.92 3.22.1c.68.08.95.93.45 1.42l-2.7 2.22.89 3.2c.07.69-.65 1.19-1.25.88z"></path>
  </svg>
);

export const NodeIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M22.2,9.3c-2.8-1.4-5.3-2.1-7.5-2.1c-1.2,0-2.3,0.2-3.3,0.5C10.5,8,9.7,8.3,9,8.5c-0.1,0-0.2,0-0.3,0 c-0.8,0-1.6-0.2-2.3-0.5C5.6,7.7,4.8,7.3,4,7.2C3.1,7,2.2,7,1.3,7.3C0.8,7.5,0.4,7.8,0.2,8.2C0,8.7,0,9.2,0.2,9.7 c0.2,0.5,0.6,0.9,1.1,1.1c0.9,0.3,1.8,0.3,2.7,0.1c0.9-0.2,1.7-0.6,2.5-0.9c0.1,0,0.1,0,0.2,0c0.2,0,0.3,0,0.5,0.1 c1.7,0.6,3.6,0.8,5.5,0.8c2.1,0,4.6-0.6,7.2-2C22.6,8.6,23,7.9,22.8,7.2C22.6,6.5,22,6.1,21.3,6.3c-0.1,0-0.1,0-0.2,0l0,0 c-2.5,1.2-5,1.8-7.1,1.8c-1.8,0-3.6-0.2-5.3-0.8c-0.1,0-0.2-0.1-0.3-0.1c-0.1,0-0.2,0-0.2,0c-0.8,0.3-1.6,0.6-2.5,0.9 c-0.8,0.2-1.7,0.2-2.5-0.1c-0.4-0.1-0.7-0.4-0.8-0.8c-0.1-0.4-0.1-0.8,0.1-1.1c0.2-0.4,0.5-0.6,0.9-0.7c0.8-0.2,1.7-0.2,2.5,0.1 c0.8,0.2,1.5,0.6,2.3,0.9c0.1,0,0.2,0,0.3,0c0.8,0,1.6,0.2,2.3,0.5c0.9,0.3,2,0.5,3.1,0.5c2.1,0,4.5-0.7,7.2-2 c2.7-1.3,5.8-2.5,5.8-2.5c0.7-0.3,1.5,0.1,1.8,0.8C24.4,9.2,24,10,23.3,10.3c-0.1,0-0.1,0-0.2,0l-2.1,0.9c-2.6,1.2-5.1,1.8-7.2,1.8 c-1.3,0-2.6-0.1-3.8-0.4c-1.2-0.3-2.4-0.7-3.6-1.2c-0.1,0-0.2-0.1-0.3-0.1c-0.1,0-0.2,0-0.3,0c-0.1,0-0.1,0-0.2,0 c-2.6,1.2-5.1,1.8-7.2,1.8c-1,0-2-0.1-3-0.3c-0.7-0.2-1.5,0.2-1.8,0.9c-0.3,0.7,0.1,1.5,0.8,1.8c1,0.3,2,0.5,3,0.5 c2.2,0,4.8-0.6,7.5-2c0.1,0,0.2-0.1,0.3-0.1c0.1,0,0.2,0,0.3,0c1.2,0.5,2.4,0.9,3.6,1.2c1.2,0.3,2.5,0.4,3.8,0.4 c2.1,0,4.6-0.6,7.2-1.9l2.1-0.9c0.1,0,0.1,0,0.2,0c0.7,0.3,1.5-0.1,1.8-0.8C23,9.9,22.6,9.2,22.2,9.3z M12.2,12.7 c-2.2,0-4.8-0.6-7.5-2c-0.1,0-0.2-0.1-0.3-0.1c-0.1,0-0.2,0-0.3,0c-1.2,0.5-2.4,0.9-3.6,1.2c-1.2,0.3-2.5,0.4-3.8,0.4 c-0.8,0-1.6-0.1-2.4-0.3c-0.7-0.2-1.5,0.2-1.8,0.9c-0.3,0.7,0.1,1.5,0.8,1.8c0.8,0.2,1.6,0.3,2.4,0.3c2.2,0,4.8-0.6,7.5-2 c0.1,0,0.2-0.1,0.3-0.1c0.1,0,0.2,0,0.3,0c1.2,0.5,2.4,0.9,3.6,1.2c1.2,0.3,2.5,0.4,3.8,0.4c2.2,0,4.8-0.6,7.5-2 c0.1,0,0.1,0,0.2,0c0.7,0.3,1.5-0.1,1.8-0.8c0.3-0.7-0.1-1.5-0.8-1.8c-0.8-0.2-1.6-0.3-2.4-0.3C17,12.1,14.4,12.7,12.2,12.7z" />
    </svg>
);

export const NetworkIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M3 2h18a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm1 4h2v-2H4v2zm4 0h2v-2H8v2z" />
    <path d="M3 13h18a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zm1 4h2v-2H4v2zm4 0h2v-2H8v2z" />
  </svg>
);

export const DockerIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22.129 9.348c-.085-.09-.183-.17-.291-.241l-1.884-1.229v-1.328c0-1.036-1.077-1.801-2.073-1.801h-1.093v-3.41c0-.588-.476-1.064-1.064-1.064H4.275c-.588 0-1.064.476-1.064 1.064v3.41H2.118c-1.026 0-2.073.785-2.073 1.801v1.328L.16 9.107a.97.97 0 00-.14.654v.001c.01.17.059.333.14.481l1.884 1.229v1.328c0 1.036 1.077 1.801 2.073 1.801h1.093v4.474c0 .588.476 1.064 1.064 1.064h12.022c.588 0 1.064-.476 1.064-1.064v-4.474h1.093c1.026 0 2.073-.785 2.073-1.801v-1.328l1.884-1.229c.14-.21.21-.46.21-.71 0-.22-.07-.44-.21-.653zm-3.001 1.76v.058c0 .24-.229.431-.518.431h-1.093v-1.789h-1.064v1.789h-1.064v-1.789h-1.064v1.789h-1.064v-1.789h-1.064v1.789h-1.064v-1.789h-1.064v-1.789h-1.064v-1.789H6.843v1.789H5.779v-1.789H4.715v-1.789H3.182c-.279 0-.518-.191-.518-.431v-.058l-.004-.002 1.41-1.223 1.442-1.249v.03c0 .24.229.431.518.431h1.093v1.789h1.064v-1.789h1.064v-1.789h1.064v-1.789h1.064v-1.789h1.064v-1.789h1.064v-1.789h1.064v-1.789h1.064v1.789h1.064c.279 0 .518.191.518.431v-.029l2.848 2.472z" />
  </svg>
);

export const AIAutomationIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 7.5h9v9h-9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 7.5V6a1.5 1.5 0 011.5-1.5h0A1.5 1.5 0 0113.5 6v1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 16.5v1.5a1.5 1.5 0 001.5 1.5h0a1.5 1.5 0 001.5-1.5v-1.5" />
        <circle cx="12" cy="12" r="1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12H6m12 0h-1.5" />
    </svg>
);


export const FigmaIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M15 12c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3z"></path>
    <path d="M12 9c-1.657 0-3 1.343-3 3s1.343 3 3 3h3V9h-3z" fill="#0A9D58"></path>
    <path d="M9 12c0-1.657 1.343-3 3-3v6c-1.657 0-3-1.343-3-3z" fill="#F24E1E"></path>
    <path d="M9 6c0-1.657 1.343-3 3-3v6c-1.657 0-3-1.343-3-3z" fill="#FF7262"></path>
    <path d="M15 6c0 1.657-1.343 3-3 3V3c1.657 0 3 1.343 3 3z" fill="#A259FF"></path>
  </svg>
);

export const LaravelIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M11.38.45L2.3.95l-1.85 18.2L4.8 5.65l6.58-5.2zm.74 0l9.08.5-1.85 18.2-4.35-13.5-6.58-5.2zM23.55 5.2L19.1 22.6l-5.9-4.35-1.6-4.55 4.35-4.55 7.6 1.05zM.45 5.2l4.45 17.4-5.9-4.35-1.6-4.55L1.75 9.2l-1.3-4zm11.1 6.55l-3.3 8.4 3.3 2.5 3.3-2.5-3.3-8.4z"/>
    </svg>
);

export const GithubIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.168 6.839 9.492.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.338 4.695-4.566 4.943.359.308.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd"></path>
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
  </svg>
);

export const TwitterIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919C8.415 2.175 8.796 2.163 12 2.163zm0 1.802c-3.11 0-3.467.012-4.695.068-2.61.12-3.832 1.344-3.953 3.953-.056 1.228-.068 1.585-.068 4.695s.012 3.467.068 4.695c.12 2.61 1.343 3.832 3.953 3.953 1.228.056 1.585.068 4.695.068s3.467-.012 4.695-.068c2.61-.12 3.832-1.343 3.953-3.953.056-1.228.068-1.585.068-4.695s-.012-3.467-.068-4.695c-.12-2.61-1.343-3.832-3.953-3.953C15.467 3.977 15.11 3.965 12 3.965z"></path>
    <path d="M12 6.847a5.153 5.153 0 100 10.306 5.153 5.153 0 000-10.306zm0 8.498a3.345 3.345 0 110-6.69 3.345 3.345 0 010 6.69z"></path>
    <path d="M16.949 6.847a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z"></path>
  </svg>
);

export const YouTubeIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M21.582 7.042c-.22-1.234-1.23-2.243-2.464-2.464C17.52 4 12 4 12 4s-5.52 0-7.118.578c-1.234.221-2.244 1.23-2.464 2.464C2 8.64 2 12 2 12s0 3.36.578 4.958c.22 1.234 1.23 2.243 2.464 2.464C6.48 20 12 20 12 20s5.52 0 7.118-.578c1.234-.221 2.244-1.23 2.464-2.464C22 15.36 22 12 22 12s0-3.36-.418-4.958zM9.75 15.5V8.5l6 3.5-6 3.5z"></path>
  </svg>
);

// Fix: Add UserIcon for chat component.
export const UserIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path>
    </svg>
);

// Fix: Add SendIcon for chat component.
export const SendIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
    </svg>
);

export const LinkIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export const QuoteIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M6 17h3l2-4V7H5v6h3l-2 4zm8 0h3l2-4V7h-6v6h3l-2 4z"></path>
    </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

export const ArrowUpIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
  </svg>
);

export const DocumentIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
  </svg>
);

export const CertificateIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.4-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.4-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.4 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.745 3.745 0 0112 3c1.268 0 2.4.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
  </svg>
);

export const FolderIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9.75h16.5m-16.5 0a2.25 2.25 0 01-2.25-2.25V5.25A2.25 2.25 0 013.75 3h5.25a2.25 2.25 0 011.8.9l.6 1.2a2.25 2.25 0 001.8.9h5.25a2.25 2.25 0 012.25 2.25v9.75a2.25 2.25 0 01-2.25-2.25h-13.5a2.25 2.25 0 01-2.25-2.25z" />
  </svg>
);

export const EmailIcon: React.FC<IconProps> = (props) => (
    <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
);

export const PhoneIcon: React.FC<IconProps> = (props) => (
    <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 6.75z" />
    </svg>
);

export const LocationIcon: React.FC<IconProps> = (props) => (
    <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
);

export const CaseStudyIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 13.5h3.375m-3.375 0h-1.5m1.5 0v-3.375m0 3.375v-1.5m3.375 1.5v-3.375" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
  </svg>
);

export const PresentationIcon: React.FC<IconProps> = (props) => (
    <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h12A2.25 2.25 0 0020.25 14.25V3M3.75 21h16.5M12 16.5v4.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 12l2.25-2.25 2.25 2.25m-4.5 0L12 14.25l2.25-2.25" />
    </svg>
);

export const MenuIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = (props) => (
    <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
);

export const MicrophoneIcon: React.FC<IconProps> = (props) => (
    <svg fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 10v2a7 7 0 01-14 0v-2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19v3" />
    </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 012.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.07-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.17 1.73 2.64 4.19 3.7 2.46 1.07 2.46.71 2.9.67.44-.04 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29z"/>
  </svg>
);

export const CopyIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
  </svg>
);

export const ClockIcon: React.FC<IconProps> = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);