export enum PageView {
  HOME = 'HOME',
  DASHBOARD = 'DASHBOARD',
  HOW_IT_WORKS = 'HOW_IT_WORKS',
  ADVANTAGES = 'ADVANTAGES',
  CALCULATOR = 'CALCULATOR'
}

export interface NavItem {
  label: string;
  view: PageView;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface StepData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export interface SensorData {
  ldr: {
    tl: number; // Top Left
    tr: number; // Top Right
    bl: number; // Bottom Left
    br: number; // Bottom Right
  };
  power: {
    voltage: number;
    current: number;
    watts: number;
  };
  position: {
    azimuth: number;
    elevation: number;
  };
  motors: {
    horizontal: 'IDLE' | 'CW' | 'CCW';
    vertical: 'IDLE' | 'UP' | 'DOWN';
  };
}