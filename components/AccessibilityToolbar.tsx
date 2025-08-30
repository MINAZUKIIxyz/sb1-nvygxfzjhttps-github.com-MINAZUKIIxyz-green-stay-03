'use client';

import { useState, useEffect } from 'react';
import { Minus, Plus, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AccessibilityToolbar() {
  const [fontSize, setFontSize] = useState(16);
  const [highContrast, setHighContrast] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Load saved preferences
    const savedFontSize = localStorage.getItem('accessibility-font-size');
    const savedHighContrast = localStorage.getItem('accessibility-high-contrast') === 'true';
    
    if (savedFontSize) {
      const size = parseInt(savedFontSize, 10);
      setFontSize(size);
      applyFontSize(size);
    }
    
    if (savedHighContrast) {
      setHighContrast(true);
      applyHighContrast(true);
    }
  }, []);

  const applyFontSize = (size: number) => {
    document.documentElement.style.setProperty('--font-size-scale', `${size / 16}`);
  };

  const applyHighContrast = (enabled: boolean) => {
    if (enabled) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  };

  const decreaseFontSize = () => {
    const newSize = Math.max(14, fontSize - 2);
    setFontSize(newSize);
    applyFontSize(newSize);
    localStorage.setItem('accessibility-font-size', newSize.toString());
  };

  const increaseFontSize = () => {
    const newSize = Math.min(20, fontSize + 2);
    setFontSize(newSize);
    applyFontSize(newSize);
    localStorage.setItem('accessibility-font-size', newSize.toString());
  };

  const toggleHighContrast = () => {
    const newValue = !highContrast;
    setHighContrast(newValue);
    applyHighContrast(newValue);
    localStorage.setItem('accessibility-high-contrast', newValue.toString());
  };

  if (!isClient) return null;

  return (
    <div className="fixed top-4 right-4 z-50 bg-background border border-border rounded-lg p-2 shadow-lg">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium sr-only">Accessibility Tools</span>
        <Button
          variant="outline"
          size="sm"
          onClick={decreaseFontSize}
          aria-label="Matn kichraytirish"
          title="Matn kichraytirish"
          disabled={fontSize <= 14}
        >
          <Minus className="w-4 h-4" />
          <span className="ml-1">A−</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={increaseFontSize}
          aria-label="Matn kattalatitrish"
          title="Matn kattalashtirish"
          disabled={fontSize >= 20}
        >
          <Plus className="w-4 h-4" />
          <span className="ml-1">A+</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={toggleHighContrast}
          aria-label="Yuqori kontrast"
          aria-pressed={highContrast}
          title="Yuqori kontrast"
        >
          <Eye className="w-4 h-4" />
          <span className="ml-1 hidden sm:inline">Kontrast</span>
        </Button>
      </div>
    </div>
  );
}