import { PageView, NavItem, StepData } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Live Dashboard', view: PageView.DASHBOARD },
  { label: 'Home', view: PageView.HOME },
  { label: 'Technology', view: PageView.HOW_IT_WORKS },
  { label: 'ROI Calculator', view: PageView.CALCULATOR },
];

export const LDR_STEPS: StepData[] = [
  {
    id: 1,
    title: 'Sense the Light',
    subtitle: 'LDR Sensor Array',
    description: 'Small, robust sensors are positioned on the array to detect the precise direction of the strongest sunlight.',
    iconName: 'Sun'
  },
  {
    id: 2,
    title: 'Calculate Optimal Angle',
    subtitle: 'Microcontroller Brain',
    description: 'Our smart, cost-effective algorithm processes the LDR data, calculating the single optimal angle (Azimuth/Elevation) for peak energy generation.',
    iconName: 'Cpu'
  },
  {
    id: 3,
    title: 'Actuate the Change',
    subtitle: 'Whisper-Quiet Actuators',
    description: 'Low-profile motors make precise, ultra-quiet adjustments to subtly tilt your panels for perfect perpendicular alignment.',
    iconName: 'Move'
  },
  {
    id: 4,
    title: 'Maximize Yield',
    subtitle: 'Continuous Optimization',
    description: 'The loop repeats throughout the day, guaranteeing up to 45% more energy output compared to static mounts.',
    iconName: 'Zap'
  }
];