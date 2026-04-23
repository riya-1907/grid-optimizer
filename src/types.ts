/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Consumption {
  timestamp: string;
  energy_kwh: number;
  water_gal: number;
}

export interface Building {
  id: string;
  name: string;
  location: string;
  user_id: string;
}

export interface MachineryStatus {
  id: string;
  name: string;
  status: 'running' | 'idle' | 'off' | 'maintenance';
  type: 'hvac' | 'pump' | 'heater' | 'lighting';
  hourlyCost: number;
  currentLoad: number;
  optimalHours: number[];
}

export interface Suggestion {
  id: string;
  action: 'schedule' | 'switch-off' | 'reduce-load';
  machinery: string;
  description: string;
  estimatedSavings: number;
  priority: 'low' | 'medium' | 'high';
  confidence: number;
}

export interface LoadPattern {
  hour: number;
  peakProbability: number;
}
