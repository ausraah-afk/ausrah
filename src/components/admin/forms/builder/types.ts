export type BlockType =
    // Input Fields
    | 'text' | 'textarea' | 'email' | 'number' | 'url' | 'phone'
    | 'select' | 'checkbox' | 'radio' | 'date' | 'file' | 'rating'
    // Content Blocks
    | 'h1' | 'h2' | 'h3' | 'paragraph' | 'divider' | 'quote';

export interface FormBlock {
    id: string;
    type: BlockType;
    label: string; // The main text content (Question for fields, Text for content)

    // Field Specific
    required?: boolean;
    placeholder?: string;
    options?: string[]; // For select, radio, checkbox
    helpText?: string; // Description below the field
    validation?: {
        minLength?: number;
        maxLength?: number;
        exactLength?: number; // User asked "how many numbers", this is likely what they mean
    };

    // UI State (Client-only, mapped out before save)
    isFocused?: boolean;
}

export interface FormDesign {
    coverUrl?: string;
    logoUrl?: string;
    // Colors
    backgroundColor?: string; // Tally usually transparent/white, but supports colors
    textColor?: string;
    buttonColor?: string;
    // Typography
    font?: 'inter' | 'cairo' | 'ibm-plex-sans';
}

// Update the FormBuilder Props or main Form interface later to include this.
