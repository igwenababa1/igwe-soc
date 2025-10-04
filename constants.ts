
import type { 
  ChimeraComponent, 
  DefenseCategory, 
  MitigationStrategy, 
  Difficulty, 
  OsintData,
  SocData,
  ForensicData,
  Command
} from './types';
import { 
  ReconIcon, 
  ExploitIcon, 
  MemoryIcon, 
  C2Icon, 
  StealthIcon, 
  ServerIcon,
  NetworkIcon,
  ShieldIcon
} from './components/icons';

export const chimeraComponents: ChimeraComponent[] = [
  {
    id: 'recon',
    title: 'Zero-Click Reconnaissance',
    description: 'The malware initiates by receiving a specially crafted, silent message. This message probes the target application for a specific vulnerability without any user interaction.',
    simulatedAction: 'Application receives a malformed data packet that triggers an information leak.',
    underlyingPrinciple: 'Exploiting parsing vulnerabilities in complex data formats (e.g., images, protocol messages) to gather information about the target environment.',
    icon: ReconIcon,
  },
  {
    id: 'exploit',
    title: 'Vulnerability Exploitation',
    description: 'Upon confirming the vulnerability, a second crafted message is sent, which triggers a buffer overflow, allowing for arbitrary code execution.',
    simulatedAction: 'A specific function call within the application is hijacked, redirecting execution flow to the malware’s bootstrap code.',
    underlyingPrinciple: 'Classic memory corruption vulnerability where the application fails to properly validate input size, leading to code execution.',
    icon: ExploitIcon,
  },
  {
    id: 'memory-payload',
    title: 'In-Memory Payload',
    description: 'The initial exploit code does not write to disk. Instead, it allocates a region of memory, decrypts the main payload, and executes it directly from RAM.',
    simulatedAction: 'System logs show memory allocation (e.g., VirtualAlloc) followed by execution from a non-image-backed memory region.',
    underlyingPrinciple: 'Fileless malware technique designed to evade traditional antivirus software that primarily scans files on disk.',
    icon: MemoryIcon,
  },
  {
    id: 'c2-comms',
    title: 'C2 Communication',
    description: 'The in-memory payload establishes a covert command-and-control channel using DNS-over-HTTPS (DoH) to blend in with legitimate network traffic.',
    simulatedAction: 'Network logs show encrypted DNS queries to known public DoH resolvers, but with unusual subdomain patterns.',
    underlyingPrinciple: 'Using common, encrypted protocols for C2 to bypass network firewalls and intrusion detection systems.',
    icon: C2Icon,
  },
  {
    id: 'stealth',
    title: 'Stealth & Persistence',
    description: 'The malware uses techniques like API hooking and process hollowing to hide its presence. For persistence, it creates a registry key that masquerades as a legitimate system component.',
    simulatedAction: 'A legitimate process (e.g., svchost.exe) is observed making anomalous network connections and accessing sensitive files.',
    underlyingPrinciple: 'Living-off-the-land (LotL) and evasion techniques to avoid detection by security software and analysts.',
    icon: StealthIcon,
  },
];

export const behavioralIoCs: DefenseCategory = {
  title: 'Behavioral IoCs',
  icon: ShieldIcon,
  items: [
    {
      title: 'Anomalous Process Execution',
      relatedComponents: ['Stealth & Persistence'],
      content: {
        easy: {
          tooltip: 'A common Windows process starts acting weird.',
          description: 'A legitimate system process, such as `svchost.exe`, is observed spawning unusual child processes like `powershell.exe` or `cmd.exe`.',
          analysis: 'This is a strong indicator of process injection or hollowing, where malware injects its code into a trusted process to evade detection.'
        },
        medium: {
          tooltip: 'A system process makes unexpected network calls.',
          description: 'The process `explorer.exe` is observed making direct outbound network connections to non-standard ports, which is highly unusual for this process.',
          analysis: 'Malware often uses legitimate processes to bypass firewall rules. Monitoring process behavior and its network activity is crucial for detection.'
        },
        hard: {
          tooltip: 'Parent-Child process relationship is suspicious.',
          description: 'An Office application (e.g., `WINWORD.EXE`) spawns a `WMIPrvSE.exe` process, which is not a typical parent-child relationship.',
          analysis: 'This indicates potential abuse of WMI for lateral movement or persistence. Analyzing process ancestry is key to uncovering these techniques.'
        }
      }
    }
  ]
};

export const networkIoCs: DefenseCategory = {
  title: 'Network IoCs',
  icon: NetworkIcon,
  items: [
    {
      title: 'DNS-over-HTTPS (DoH) Tunneling',
      relatedComponents: ['C2 Communication'],
      content: {
        easy: {
          tooltip: 'Weird DNS traffic that is encrypted.',
          description: 'A high volume of DNS queries are being sent to known DoH resolvers like Cloudflare (1.1.1.1) or Google (8.8.8.8) over port 443.',
          analysis: 'While DoH is a legitimate privacy feature, malware abuses it to hide C2 communications within encrypted HTTPS traffic, making it hard to inspect.'
        },
        medium: {
          tooltip: 'Long, random-looking domain names in DNS queries.',
          description: 'DoH queries contain unusually long and high-entropy subdomains, such as `a1b2c3d4e5f6.evil.example.com`.',
          analysis: 'This is a common pattern for Domain Generation Algorithms (DGAs) used by malware to locate C2 servers. The randomness helps evade simple blocklists.'
        },
        hard: {
          tooltip: 'The timing and size of DNS packets are strange.',
          description: 'Periodic, fixed-size DNS queries (beacons) are observed, consistent with a C2 heartbeat, even when the user is inactive.',
          analysis: 'Analyzing the metadata of encrypted traffic (JA3/JARM fingerprinting, timing, size) can reveal malicious beaconing hidden within DoH.'
        }
      }
    }
  ]
};

export const hostIoCs: DefenseCategory = {
  title: 'Host-Based IoCs',
  icon: ServerIcon,
  items: [
    {
      title: 'Registry Key Persistence',
      relatedComponents: ['Stealth & Persistence'],
      content: {
        easy: {
          tooltip: 'A weird program set to run on startup.',
          description: 'A new entry is found in the `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run` registry key pointing to an obfuscated script.',
          analysis: 'The "Run" keys are a common and simple persistence mechanism for malware to ensure it executes every time the user logs on.'
        },
        medium: {
          tooltip: 'A system setting is hijacked to run malware.',
          description: 'The debugger for a legitimate system process (e.g., `sethc.exe`) is set to the malware executable, a technique known as "Image File Execution Options injection".',
          analysis: 'This is a more advanced persistence technique. When the original program is launched (e.g., by pressing sticky keys), the malware runs instead.'
        },
        hard: {
          tooltip: 'A hidden, encoded command in the registry.',
          description: 'A large, Base64-encoded PowerShell command is stored in a non-standard registry key, designed to be executed by a separate, benign-looking script.',
          analysis: 'This "fileless" persistence technique avoids dropping malicious files on disk by storing the payload directly in the registry, making it harder to detect.'
        }
      }
    }
  ]
};

export const mitigationStrategies: MitigationStrategy[] = [
    {
        title: 'Application Patching and Hardening',
        description: 'Keep all software, especially public-facing applications like chat clients, updated with the latest security patches to prevent initial exploitation.'
    },
    {
        title: 'Memory Protection',
        description: 'Utilize security features like ASLR (Address Space Layout Randomization) and DEP (Data Execution Prevention) to make memory corruption exploits more difficult.'
    },
    {
        title: 'Egress Traffic Filtering',
        description: 'Restrict outbound network connections to only what is necessary. Consider decrypting and inspecting TLS/HTTPS traffic for anomalies, including DoH.'
    },
    {
        title: 'Endpoint Detection and Response (EDR)',
        description: 'Deploy an EDR solution to monitor for behavioral anomalies like suspicious process creation, memory allocation patterns, and registry modifications.'
    }
];

export const osintSimulationData: Record<Difficulty, OsintData> = {
  easy: {
    ip: { ipAddress: '198.51.100.5', location: 'Russia', reputation: 'Known C2 Server' },
    domain: { domainName: 'secure-updater.net', registrar: 'NameCheap', reputation: 'Malicious' },
    hash: { sha256: 'a1b2...', virustotal: '56/70 detections' }
  },
  medium: {
    ip: { ipAddress: '203.0.113.10', location: 'Netherlands', reputation: 'Recently seen in phishing campaigns' },
    domain: { domainName: 'cdn.data-storage.ws', registrar: 'Epik', reputation: 'Suspicious' },
    hash: { sha256: 'c3d4...', virustotal: '12/70 detections' }
  },
  hard: {
    ip: { ipAddress: '192.0.2.25', location: 'USA (Cloudflare)', reputation: 'Benign (traffic is proxied)' },
    domain: { domainName: 'acme-analytics-dashboard.com', registrar: 'GoDaddy', reputation: 'Benign (compromised domain)' },
    hash: { sha256: 'e5f6...', virustotal: '0/70 detections (Polymorphic)' }
  }
};

export const socSimulationData: Record<Difficulty, SocData> = {
  easy: {
    alerts: [{ id: 1, timestamp: '14:01:15Z', title: 'High Volume of Outbound DNS Queries', description: 'Host 10.1.1.5 initiated 500+ DNS queries in 1 minute.', severity: 'High' }],
    siemLogs: ['[SIEM] 14:01:15Z - High DNS query volume from 10.1.1.5 to 1.1.1.1'],
    wazuhEvents: ['[Wazuh] Alert Level 12: Multiple security events from host 10.1.1.5']
  },
  medium: {
    alerts: [{ id: 1, timestamp: '14:02:30Z', title: 'Potential Process Hollowing Detected', description: 'svchost.exe (PID 1234) made a network connection to 203.0.113.10', severity: 'High' }],
    siemLogs: ['[SIEM] 14:02:30Z - Process svchost.exe on host 10.1.1.5 connected to known suspicious IP 203.0.113.10'],
    wazuhEvents: ['[Wazuh] Alert: Anomalous network connection by svchost.exe']
  },
  hard: {
    alerts: [{ id: 1, timestamp: '14:03:45Z', title: 'Anomalous WMI Activity', description: 'WMI process spawned by WINWORD.EXE on host 10.1.1.5', severity: 'Medium' }],
    siemLogs: ['[SIEM] 14:03:45Z - Suspicious Parent-Child Process: WINWORD.EXE -> WMIPrvSE.exe'],
    wazuhEvents: ['[Wazuh] Rule 60105: Suspicious process execution']
  }
};

export const forensicSimulationData: Record<Difficulty, ForensicData> = {
  easy: {
    vulnerability: { cveId: 'CVE-2023-12345', target: 'Enterprise Chat Client v1.2', cvssScore: '9.8', severity: 'CRITICAL', description: 'A remote code execution vulnerability exists due to improper handling of crafted messages.', recommendation: 'Update to v1.3 immediately.' },
    timeline: [{ timestamp: '14:00:00Z', tactic: 'Execution', technique: 'T1203', description: 'User receives malicious message.', logCorrelation: 'chat-server.log' }],
    memory: [{ description: 'Suspicious memory region found:', command: 'volatility -f mem.dmp malfind', output: ['0x4a000000 768 bytes (RWX)'] }],
    threatIntel: [{ indicator: 'secure-updater.net', indicatorType: 'Domain', reputation: 'Malicious', threatActor: 'FIN7' }]
  },
  medium: {
    vulnerability: { cveId: 'CVE-2023-12345', target: 'Enterprise Chat Client v1.2', cvssScore: '9.8', severity: 'CRITICAL', description: 'A remote code execution vulnerability exists due to improper handling of crafted messages.', recommendation: 'Update to v1.3 immediately.' },
    timeline: [{ timestamp: '14:02:30Z', tactic: 'Defense Evasion', technique: 'T1055', description: 'Payload injected into svchost.exe.', logCorrelation: 'sysmon-event-8.log' }],
    memory: [{ description: 'Injected thread in svchost.exe:', command: 'volatility -f mem.dmp threads --pid 1234', output: ['TID 5678 starts at UNKNOWN_MODULE!0x4a001000'] }],
    threatIntel: [{ indicator: '203.0.113.10', indicatorType: 'IP', reputation: 'Suspicious', threatActor: 'APT29' }]
  },
  hard: {
    vulnerability: { cveId: 'CVE-2023-12345', target: 'Enterprise Chat Client v1.2', cvssScore: '9.8', severity: 'CRITICAL', description: 'A remote code execution vulnerability exists due to improper handling of crafted messages.', recommendation: 'Update to v1.3 immediately.' },
    timeline: [{ timestamp: '14:03:45Z', tactic: 'Persistence', technique: 'T1546.008', description: 'Persistence via IFEO registry key.', logCorrelation: 'registry-hive.log' }],
    memory: [{ description: 'No unpacked strings found in memory:', command: 'strings mem.dmp | grep "C2_SERVER"', output: ['(No output)'] }],
    threatIntel: [{ indicator: 'e5f6...', indicatorType: 'SHA256', reputation: 'Unknown', threatActor: 'Unknown' }]
  }
};

export const terminalCommands: Record<string, Command> = {
  help: {
    command: 'help',
    description: 'Displays a list of available commands.',
    output: [
      'Available commands:',
      '  help          - Show this help message',
      '  scan <ip>     - Scan a target IP address',
      '  netstat       - Display network connections',
      '  ps            - List running processes',
      '  clear         - Clear the terminal screen',
    ]
  },
  scan: {
    command: 'scan',
    description: 'Scans a target IP address.',
    output: (args: string[]) => {
      if (args.length === 0) return ['Usage: scan <ip>'];
      const ip = args[0];
      return [`Scanning ${ip}...`, 'Scan complete. Open ports: 80, 443.'];
    }
  },
  netstat: {
    command: 'netstat',
    description: 'Displays network connections.',
    output: [
      'Active Connections',
      'Proto  Local Address          Foreign Address        State',
      'TCP    10.1.1.5:54321         1.1.1.1:443            ESTABLISHED',
      'TCP    10.1.1.5:54322         8.8.8.8:443            ESTABLISHED',
    ]
  },
  ps: {
    command: 'ps',
    description: 'Lists running processes.',
    output: [
      'PID   Process Name',
      '123   svchost.exe',
      '456   explorer.exe',
      '789   chat_client.exe'
    ]
  }
};
