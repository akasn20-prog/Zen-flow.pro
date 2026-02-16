
export enum ToolType {
  VISIONARY = 'VISIONARY',
  LIVE_SENSEI = 'LIVE_SENSEI',
  IDEA_HUB = 'IDEA_HUB',
  SMART_SEARCH = 'SMART_SEARCH'
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface IdeaNode {
  id: string;
  label: string;
  details?: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}
