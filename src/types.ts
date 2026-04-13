export interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  content: string[];
  type: 'title' | 'content' | 'features' | 'tech' | 'results' | 'end';
  footer?: string;
}

export interface Equipment {
  id: string;
  name: string;
  inventoryNumber: string;
  category: 'Computer' | 'Printer' | 'Network' | 'Peripheral';
  status: 'In Use' | 'Repair' | 'Storage';
  location: string;
  responsible: string;
}
