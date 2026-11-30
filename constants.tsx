import React from 'react';
import type { Project, Skill, Testimonial, LinkItem, BlogPost } from './types';
import { ReactIcon, TypeScriptIcon, TailwindIcon, GeminiIcon, NodeIcon, FigmaIcon, NetworkIcon, LaravelIcon, DockerIcon, AIAutomationIcon, DocumentIcon, GithubIcon, CaseStudyIcon, MicrophoneIcon } from './components/Icons';

export const NAV_LINKS = [
  { name: 'Profile', href: '#profile' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Blog', href: '#blog' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Resources', href: '#resources' },
  { name: 'Contact', href: '#contact' },
];

export const SKILLS: Skill[] = [
  { name: 'React', icon: <ReactIcon /> },
  { name: 'TypeScript', icon: <TypeScriptIcon /> },
  { name: 'Tailwind CSS', icon: <TailwindIcon /> },
  { name: 'Node.js', icon: <NodeIcon /> },
  { name: 'Laravel', icon: <LaravelIcon /> },
  { name: 'Networking', icon: <NetworkIcon /> },
  { name: 'Docker', icon: <DockerIcon /> },
  { name: 'AI Automation', icon: <AIAutomationIcon /> },
  { name: 'Gemini API', icon: <GeminiIcon /> },
  { name: 'Figma', icon: <FigmaIcon /> },
];

export const PROJECTS: Project[] = [
  {
    title: 'PacketLens (Web Dashboard Network Traffic Analyzer)',
    description: 'PacketLens is a lightweight, Python-based application designed to passively intercept, decode, and visualize local network traffic in real-time. It solves the "information overload" problem by automatically aggregating raw packet data into an intuitive, web-based graphical dashboard.',
    tags: ['Python', 'Networking', 'Traffic Analysis', 'Web Dashboard'],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    liveUrl: 'https://github.com/felixgift254-source/packetlens',
    githubUrl: 'https://github.com/felixgift254-source/packetlens',
  },
  {
    title: 'BizFlow Suite',
    description: 'An e-commerce solution with an integrated AI-powered assistant for customer support, enhancing user engagement and sales.',
    tags: ['Next.js', 'Gemini API', 'Stripe', 'PostgreSQL'],
    imageUrl: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    liveUrl: 'https://github.com/felixgift254-source',
    githubUrl: 'https://github.com/felixgift254-source',
  },
  {
    title: 'D.M.R (Digital Metabolic Reversal System)',
    description: 'A comprehensive full-stack application for Type 2 Diabetes reversal, featuring a React frontend, Express API, and PostgreSQL database managed with Prisma ORM.',
    tags: ['React', 'Express', 'PostgreSQL', 'Prisma ORM', 'TypeScript'],
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1170&q=80',
    liveUrl: 'https://github.com/felixgift254-source/dmr-system',
    githubUrl: 'https://github.com/felixgift254-source/dmr-system',
  },
  {
    title: 'Billing-System (ISP Billing & PPPoE Management)',
    description: 'A full-stack ISP management platform for automating subscriber billing, PPPoE session control, M-Pesa payments, and SMS notifications — built around a Database as Source of Truth architecture.',
    tags: ['Networking', 'PPPoE', 'M-Pesa API', 'PostgreSQL', 'Docker'],
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1170&q=80',
    liveUrl: 'https://github.com/felixgift254-source/isp-billing-system',
    githubUrl: 'https://github.com/felixgift254-source/isp-billing-system',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'demystifying-subnetting',
    title: 'Demystifying IP Subnetting & CIDR for Full Stack Developers',
    excerpt: "Why understanding network subnetting, netmasks, and CIDR blocks is essential for architecting secure cloud VPCs, container networking, and backend infrastructure.",
    tags: ['Networking', 'CIDR', 'Architecture', 'DevOps'],
    date: 'Nov 2026',
    readTime: '5 min read',
    content: `
# Demystifying IP Subnetting & CIDR for Full Stack Developers

As full-stack developers, we frequently spend our time inside application code, APIs, and databases. Yet, the moment we deploy applications to cloud environments (AWS, GCP, DigitalOcean) or configure container networks with Docker, network fundamentals suddenly become unavoidable.

One concept that frequently trips up developers is **IP Subnetting** and **CIDR (Classless Inter-Domain Routing)** notation.

---

## 1. Why Subnetting Matters to Modern Developers

When you configure:
- A cloud VPC (Virtual Private Cloud)
- Isolated private database subnets
- Docker custom bridge networks (\`docker network create\`)
- VPN tunnels to connect local infrastructure to remote clusters

You are making decisions about IP address allocation, network boundaries, and security routing. Understanding how subnets work ensures you don't inadvertently expose private databases to the public internet or run out of IP addresses in your container cluster.

---

## 2. The Anatomy of an IPv4 Address

An IPv4 address consists of **32 bits**, grouped into four 8-bit octets:

\`\`\`
192.168.1.1  =>  11000000.10101000.00000001.00000001
\`\`\`

Every IP address is divided into two distinct components:
1. **Network ID**: Identifies the specific network segment.
2. **Host ID**: Identifies the individual device (server, container, router) on that network.

The **Subnet Mask** tells operating systems and routers where the network portion ends and where the host portion begins.

---

## 3. Understanding CIDR Notation

Historically, IPv4 networks were divided into rigid classes (Class A, B, C). CIDR replaced this with prefix notation (the slash followed by a number, e.g., \`/24\`).

The prefix number simply indicates **how many bits are reserved for the Network ID**:

- **/24 (255.255.255.0)**: 24 network bits, 8 host bits. Gives 2^8 = 256 total addresses (254 usable, minus network & broadcast addresses).
- **/28 (255.255.255.240)**: 28 network bits, 4 host bits. Gives 2^4 = 16 total addresses (14 usable). Perfect for small private database subnets.
- **/16 (255.255.0.0)**: 16 network bits, 16 host bits. Gives 65,536 addresses. Common default size for an entire cloud VPC.

---

## 4. Real-World Cloud & Container Best Practice

When architecting a production environment:

1. **Allocate a large supernet for the VPC**: e.g., \`10.0.0.0/16\`.
2. **Carve out public subnets for Load Balancers & Gateways**: e.g., \`10.0.1.0/24\`.
3. **Carve out private subnets for Application Services**: e.g., \`10.0.10.0/24\`.
4. **Isolate databases in tightly constrained subnets**: e.g., \`10.0.20.0/28\` with zero public internet gateways.

By mastering subnets, you bridge the gap between software development and systems engineering—ensuring your applications run on infrastructure that is secure, scalable, and resilient by design.
`,
  },
  {
    id: 'packetlens-realtime-packets',
    title: 'Real-Time Network Packet Decoding & Web Dashboards with Python',
    excerpt: "How PacketLens intercepts raw socket traffic, decodes packet headers on the fly, and streams real-time network telemetry without saturating the CPU.",
    tags: ['Python', 'Packet Analysis', 'Networking', 'PacketLens'],
    date: 'Nov 2026',
    readTime: '6 min read',
    content: `
# Real-Time Network Packet Decoding & Web Dashboards with Python

Traditional packet capture utilities like Wireshark and tcpdump are unmatched in analytical depth, but they often overwhelm developers and system administrators with raw information overload. 

When monitoring active local networks, what is usually needed is **immediate, lightweight, real-time situational awareness**: Which protocols are surging? Which endpoints are transmitting high volumes? Are there abnormal port scans or ICMP floods occurring?

This was the motivation behind building **PacketLens**.

---

## 1. Capturing Traffic at the Socket Layer

In Python, network packets can be passively intercepted at the data-link or network layer using raw sockets:

\`\`\`python
import socket

# Create raw socket binding to all incoming IP packets (Linux)
sock = socket.socket(socket.AF_PACKET, socket.SOCK_RAW, socket.ntohs(0x0003))
\`\`\`

While libraries like Scapy provide high-level packet manipulation, executing pure raw socket capture combined with struct decoding offers massive speed improvements for high-throughput packet streams.

---

## 2. High-Performance Header Unpacking

Every captured buffer begins with protocol headers. Using Python's native \`struct.unpack\`, we slice and decode the binary payload:

- **Ethernet Header (14 bytes)**: Source MAC, Destination MAC, EtherType (IPv4, ARP, IPv6).
- **IPv4 Header (20 bytes)**: TTL, Protocol (TCP, UDP, ICMP), Source IP, Destination IP.
- **Transport Layer**: Source/Destination Ports, TCP sequence numbers and flags (SYN, ACK, FIN, RST).

\`\`\`python
import struct

def parse_ip_header(raw_data):
    version_header_length = raw_data[0]
    header_length = (version_header_length & 15) * 4
    ttl, proto, src, target = struct.unpack('! 8x B B 2x 4s 4s', raw_data[:20])
    return ttl, proto, socket.inet_ntoa(src), socket.inet_ntoa(target), raw_data[header_length:]
\`\`\`

---

## 3. Mitigating the CPU Bottleneck: Producer-Consumer Queues

Attempting to process, write, and render packets synchronously will inevitably lead to buffer drops on busy network interfaces.

PacketLens decouples the capture process from telemetry aggregation:
1. **Producer Thread**: A minimal, non-blocking capture thread reading from the socket into a ring buffer queue.
2. **Aggregator Thread**: Bins packet counts by protocol, calculates bandwidth rolling averages, and tracks top talkers over sliding time windows.
3. **Web Interface Layer**: Periodically pushes structured JSON telemetry over WebSockets to an interactive browser dashboard.

---

## 4. Key Takeaways

1. **Lightweight over Exhaustive**: You don't always need deep payload inspection to spot network anomalies; metadata aggregation provides 90% of operational clarity.
2. **Decouple Ingestion from UI**: Always isolate raw packet ingress from data processing to maintain zero packet loss.
3. **Actionable Visuals**: Visualizing telemetry with charts and traffic distribution matrices empowers engineers to identify network issues in seconds rather than minutes.
`,
  },
  {
    id: 'isp-billing-database-source-of-truth',
    title: 'Architecting an ISP Billing System: Database as Source of Truth',
    excerpt: "Automating subscriber billing, PPPoE session control, and M-Pesa reconciliation by treating the database as the immutable state authority.",
    tags: ['PPPoE', 'M-Pesa API', 'PostgreSQL', 'ISP Architecture'],
    date: 'Nov 2026',
    readTime: '7 min read',
    content: `
# Architecting an ISP Billing System: Database as Source of Truth

Managing an Internet Service Provider (ISP) network involves a delicate balance between financial transactions and active network routing. 

When subscribers pay via mobile money (such as M-Pesa), their accounts must activate instantly, their PPPoE credentials must authenticate on Network Access Servers (MikroTik / Cisco routers), and overdue accounts must be gracefully disconnected without destabilizing router performance.

The most critical architectural principle for building a reliable ISP billing platform is: **The Database Must Be the Single Source of Truth**.

---

## 1. The Core Trap: Router-Centric State Management

Many early ISP setups rely on the router as the primary state holder. Scripts push active users directly to router memory, and cron jobs poll router interfaces to determine who has paid.

This model inevitably collapses:
- If a router reboots or crashes, billing state is lost.
- Race conditions between payment webhooks and router commands lead to "ghost accounts" browsing for free.
- Auditing financial history against actual bandwidth consumption becomes impossible.

---

## 2. The Database as Source of Truth Architecture

In our ISP Billing System, the database holds the authoritative state of every subscriber, plan, invoice, and session. The network routers act merely as execution engines:

\`\`\`
[ M-Pesa C2B Webhook ] 
         │ (Validated & Recorded)
         ▼
[ PostgreSQL Database ] ─── Immutable Payment Ledger
         │
         ├── Subscriber Balance Updated
         └── Service Expiration Extended
         │
         ▼
[ Provisioning Worker ] ─── Sends CoA / Disconnect Requests to Router (PPPoE)
\`\`\`

---

## 3. Handling Payments with Idempotency

When integrating with the **M-Pesa Daraja API**:
- Network timeouts, duplicate webhooks, and delayed confirmations are standard edge cases.
- Every payment payload is validated against a unique \`TransID\` with database-level uniqueness constraints.
- If M-Pesa retries a webhook, the system acknowledges with HTTP 200 without double-crediting the account.

---

## 4. Dynamic PPPoE Session Control

Subscriber access control is handled through standardized **RADIUS protocols** or deterministic router API commands:
- **Active Subscription**: Radius authentication verifies credentials against the database and assigns appropriate bandwidth profile queues (e.g. 10 Mbps Down / 5 Mbps Up).
- **Subscription Expiry**: Upon account expiration, a **Change of Authorization (CoA)** packet or automated session termination drops the PPPoE tunnel, immediately routing the client to a localized payment portal.

---

## 5. Summary

By decoupling billing logic from network hardware, you achieve:
1. **Total Hardware Agnosticism**: Routers can be swapped, upgraded, or scaled without altering subscriber records.
2. **Audit Reliability**: Every shilling received corresponds directly to authenticated network uptime.
3. **High Availability**: Subscriber provisioning recovers automatically from database state after any network disruption.
`,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Felix is a remarkable engineer who combines technical prowess with a keen eye for design. His ability to translate complex requirements into elegant, functional solutions was instrumental to our project's success.",
    name: "Evans Wekesa",
    affiliation: "African Leadership University, Kigali Rwanda"
  },
  {
    quote: "Working with Felix was a masterclass in collaboration. He's not only a skilled full-stack developer but also an excellent communicator who elevates the entire team. I would highly recommend him.",
    name: "Janet Chepkurui",
    affiliation: "Freelancer"
  }
];

// --- RESOURCES & DOWNLOADS ---
export const LINKS: LinkItem[] = [
  {
    name: 'My Elevator Pitch',
    description: 'A quick summary of my professional value.',
    href: '#pitch',
    icon: <MicrophoneIcon />,
  },
  {
    name: 'My Resume',
    description: 'View online or download the official PDF CV.',
    href: '#resume',
    icon: <DocumentIcon />,
  },
  {
    name: 'Case Studies',
    description: 'In-depth analysis of key projects and their impact.',
    href: '#projects',
    icon: <CaseStudyIcon />,
  },
  {
    name: 'GitHub Repositories',
    description: 'Explore all my public code and contributions.',
    href: 'https://github.com/felixgift254-source',
    icon: <GithubIcon />,
  },
];

export const RESUME_DATA = `
# Felix Onyango Achayo - Full Stack Developer & Network Engineer

## Summary
Results-driven and energetic Full Stack Developer and Network Engineer with over 4 years of hands-on experience designing high-performance web applications and resilient systems infrastructure. Proven track record combining analytical rigor, software engineering (React, TypeScript, Node.js), and network communications (Starlink satellite deployments, Cisco, Docker, pfSense) to build scalable, reliable solutions.

## Contact & Profile
- **Location:** Nairobi, Kenya
- **Phone:** +254 794 020 096
- **Email:** felixachayoonyango@gmail.com
- **GitHub:** https://github.com/felixgift254-source

## Skills
- **Languages:** TypeScript, JavaScript (ES6+), Python, PHP, HTML5, CSS3
- **Frameworks & UI:** React, Next.js, Node.js, Express, Laravel, Tailwind CSS, Redux
- **Databases:** PostgreSQL, Prisma ORM, MongoDB, Firebase
- **Networking & Infra:** Starlink Satellite Systems, Cisco, TCP/IP, Docker, pfSense, PPPoE, RADIUS, VPN, Firewalls
- **Tools & Methods:** Git, Vite, Webpack, Figma, Agile Coordination, Data Modeling (SPSS, R)

## Work Experience

### Freelance Developer & Systems Consultant | Self-Employed | 2020 - Present
- Architected, built, and deployed high-performance custom web applications tailored to client specifications and strategic business objectives.
- Boosted user engagement by 30% through robust responsive web design, performance optimization, and comprehensive SEO techniques.
- Partnered closely with stakeholders to translate complex requirements into clear technical roadmaps, ensuring on-time project completion.
- Leveraged modern technologies including TypeScript, React, Next.js, Node.js, and Express to craft dynamic, scalable, and accessible user interfaces.
- Engineered a robust e-commerce platform that generated a 40% growth in revenue within 90 days post-launch.
- Designed and launched a mobile app achieving 10,000+ active downloads, recognized for intuitive UI/UX and seamless performance.
- Co-developed an operational workflow tool for a nonprofit client, optimizing efficiency by 25% and cutting manual task hours.

### IT & Network Engineering Intern | Sprint IT Solutions | 2025 - 2026
- Deployed end-to-end IT network infrastructure solutions, including setup, configuration, and troubleshooting of high-speed Starlink satellite systems.
- Managed routing, enterprise access points, firewall security, and bandwidth allocation across client sites.
- Resolved escalated connectivity bottlenecks and implemented preventative network maintenance protocols.

## Education

### Technical University of Kenya – Nairobi, Kenya | 2021 - 2026
- BA, Communication and Computer Networks

### ALX Kenya | 2025 - 2026
- Software Engineering & Professional Leadership

### Kanga School | 2017 - 2021
- Kenya Certificate of Secondary Education (KCSE)

## Key Technical Projects

### PacketLens (Network Traffic Analyzer)
A lightweight, Python-based application designed to passively intercept, decode, and visualize local network traffic in real-time via an intuitive web dashboard. Tech stack: Python, Raw Sockets, Traffic Telemetry, Web Dashboard.

### BizFlow Suite
An intelligent e-commerce solution with integrated customer support tooling. Tech stack: Next.js, TypeScript, Stripe, PostgreSQL.

### D.M.R (Digital Metabolic Reversal System)
Full-stack health platform for Type 2 Diabetes reversal, featuring a React frontend, Express API, and PostgreSQL database with Prisma ORM. Tech stack: React, Express, PostgreSQL, Prisma ORM, TypeScript.

### Billing-System (ISP Billing & PPPoE Management)
A full-stack ISP management platform for automating subscriber billing, PPPoE session control, M-Pesa payments, and SMS notifications, built around a Database as Source of Truth architecture. Tech stack: Networking, PPPoE, M-Pesa API, PostgreSQL, Docker.
`;
