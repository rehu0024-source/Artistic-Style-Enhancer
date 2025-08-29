export interface Descriptor {
  id: string;
  label: string;
  min: number;
  max: number;
  defaultValue: number;
}

export type DescriptorValues = {
  [key: string]: number;
};

export interface InspirationTemplate {
    id: string;
    title: string;
    description: string;
    // Using a simple color for placeholder image background
    imagePlaceholderColor: string;
    prompt: string;
    descriptors: DescriptorValues;
}
