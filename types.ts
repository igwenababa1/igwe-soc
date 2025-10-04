
import React from 'react';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface ChimeraComponent {
  id: string;
  title: string;
  description: string;
  simulatedAction: string;
  underlyingPrinciple: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

interface DefenseContent {
  tooltip: string;
  description: string;
  analysis: string;
}

export interface DefenseItem {
  title: string;
  content: Record<Difficulty, DefenseContent>;
  relatedComponents: string[];
}

export interface DefenseCategory {
  title: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  items: DefenseItem[];
}

export interface MitigationStrategy {
  title: string;
  description: string;
}

export interface OsintDataItem {
  [key: string]: string;
}

export interface OsintData {
  ip: OsintDataItem;
  domain: OsintDataItem;
  hash: OsintDataItem;
}

export interface SocAlert {
  id: number;
  timestamp: string;
  title: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface SocData {
  alerts: SocAlert[];
  siemLogs: string[];
  wazuhEvents: string[];
}

export interface Vulnerability {
  cveId: string;
  target: string;
  cvssScore: string;
  severity: string;
  description: string;
  recommendation: string;
}

export interface TimelineEvent {
  timestamp: string;
  tactic: string;
  technique: string;
  description: string;
  logCorrelation: string;
}

export interface MemoryForensic {
  description: string;
  command: string;
  output: string[];
}

export interface ThreatIntel {
  indicator: string;
  indicatorType: string;
  reputation: string;
  threatActor: string;
}

export interface ForensicData {
  vulnerability: Vulnerability;
  timeline: TimelineEvent[];
  memory: MemoryForensic[];
  threatIntel: ThreatIntel[];
}

export interface Command {
  command: string;
  output: string[] | ((args: string[]) => string[]);
  description: string;
  isSudo?: boolean;
}
