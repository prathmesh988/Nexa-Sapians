export interface NavItem {
  id: string;
  label: string;
  icon: 'home' | 'calendar' | 'users' | 'grid' | 'split' | 'chart' | 'shield' | 'database' | 'box' | 'file-text' | 'clock' | 'activity';
  active?: boolean;
  subItems?: { id: string; label: string; active?: boolean }[];
}

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  deltaType?: 'positive' | 'neutral' | 'accent';
}

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

export interface AiChatMessage {
  userQuery: string;
  assistantResponse: string;
  contextTag: string;
}

export interface ShowcaseTabScene {
  id: string;
  tabLabel: string;
  caption: string;
  browserTitle: string;
  url: string;
  pageTitle: string;
  subtitle: string;
  user: {
    name: string;
    role: string;
    initials: string;
  };
  filterDropdownLabel: string;
  filterButtonLabel: string;
  dateLabel: string;
  actionButtonLabel: string;
  navItems: NavItem[];
  kpiSectionTitle: string;
  kpis: KpiMetric[];
  chartTitle: string;
  chartTotalLabel: string;
  chartTotalValue: string;
  chartSegments: DonutSegment[];
  aiAssistant: {
    name: string;
    chat: AiChatMessage;
  };
}

export interface ShowcaseConfig {
  projectName: string;
  tabs: ShowcaseTabScene[];
}

