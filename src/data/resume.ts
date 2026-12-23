export type Experience = {
  company: string;
  role: string;
  period: string;
  desc: string;
  tags: string[];
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  desc: string;
  tags: string[];
};

export type Contact = {
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  phoneHref: string;
  phoneDisplay: string;
  location: string;
};

export type SkillGroup = {
  cmd: string;
  out: string[];
};

export const experience: Experience[] = [
  {
    company: 'SERVER.IR',
    role: 'Senior System Administrator / DevOps',
    period: 'Jun 2026 — Present',
    desc:
      'Administer and maintain Linux production servers and hosting infrastructure. Manage and operate OpenStack cloud environments and KVM-based virtualization platforms. Deploy, manage, and troubleshoot Docker containers and containerized applications. Troubleshoot Apache, Nginx, DNS, mail services, and SSL/TLS issues. Monitor system health, optimize performance, and automate routine operations with Bash scripting and AI-powered workflows.',
    tags: ['Linux', 'OpenStack', 'KVM', 'Docker', 'Nginx', 'Bash', 'AI Automation'],
  },
  {
    company: 'FARTAK WEB DEVELOPMENT',
    role: 'Linux System Administrator & DevOps',
    period: 'Aug 2024 — Jun 2026',
    desc:
      'Managed a small hosting infrastructure including ticketing systems, backups, and virtualized environments (around 20 servers and 200+ client services). Containerized and deployed applications with Docker and Kubernetes. Automated routine tasks with n8n, Bash, and Python. Set up logging/monitoring and implemented basic high availability and load balancing for services.',
    tags: ['Linux', 'Docker', 'Kubernetes', 'n8n', 'Python', 'VMware', 'HA/LB'],
  },
  {
    company: 'TRADING 4',
    role: 'DevOps Intern',
    period: 'Mar 2023 — May 2023',
    desc:
      'Worked with Linux services, Docker, and Kubernetes clusters. Helped establish continuous build environments to speed up software development and deployments.',
    tags: ['Linux', 'Docker', 'Kubernetes', 'CI/CD'],
  },
];

export const education: Education[] = [
  {
    school: 'B.Sc. COMPUTER ENGINEERING',
    degree: 'Computer Engineering',
    period: '1401 — 1405',
    desc: 'Bachelor of Science in Computer Engineering.',
    tags: ['Computer Engineering', 'Software', 'Systems'],
  },
  {
    school: 'DIPLOMA',
    degree: 'Mathematics & Physics',
    period: 'High School Diploma',
    desc: 'Diploma in Mathematics and Physics.',
    tags: ['Math', 'Physics'],
  },
];

export const languages = 'Persian — Native&nbsp;&nbsp;|&nbsp;&nbsp;English — Advanced';

export const contact: Contact = {
  email: 'kvmykvze@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/kamyar-zarefar',
  linkedinLabel: 'kamyar zarefar',
  phoneHref: '+989116941724',
  phoneDisplay: '+98 911 694 1724',
  location: 'Rasht, Gilan, Iran',
};

export const about = {
  summary:
    'DevOps Engineer with a strong background in Linux System Administration and hands-on experience in designing, implementing, and maintaining production and hosting infrastructures. Focused on reliable deployments, stable uptime, and practical automation.',
  philosophy:
    'I optimize service management with Docker and Kubernetes, and keep systems healthy through monitoring, high availability, and load balancing. My approach goes beyond tools — continuous improvement, fewer operational errors, and better system efficiency.',
};

export const skillData: SkillGroup[] = [
  {
    cmd: 'cat /etc/skills/sysadmin',
    out: ['Linux Administration', 'Server Virtualization (ESX/VMware)', 'OpenStack / KVM', 'System Troubleshooting', 'Performance & Availability'],
  },
  {
    cmd: 'cat /etc/skills/containers',
    out: ['Docker', 'Kubernetes', 'Helm', 'Containerized Deployments'],
  },
  {
    cmd: 'cat /etc/skills/cicd',
    out: ['GitLab CI/CD', 'Jenkins', 'Ansible', 'Shell Scripting', 'n8n', 'Git / Jira'],
  },
  {
    cmd: 'cat /etc/skills/monitoring',
    out: ['Prometheus', 'Grafana', 'Zabbix'],
  },
  {
    cmd: 'cat /etc/skills/network',
    out: ['Nginx / Apache', 'DNS / SSL/TLS / Mail', 'HAProxy / Keepalived', 'MikroTik', 'Cisco CCNA'],
  },
  {
    cmd: 'cat /etc/skills/programming',
    out: ['Python (Medium)', 'MySQL'],
  },
];
