interface AdSlotProps {
  position: 'top' | 'sidebar' | 'in-article' | 'bottom';
  className?: string;
}

export default function AdSlot({ position, className = '' }: AdSlotProps) {
  // Placeholder for ad integration — will be replaced with actual ad code after AdSense approval
  const sizes = {
    top: 'h-24',
    sidebar: 'h-64',
    'in-article': 'h-24',
    bottom: 'h-24',
  };

  return (
    <div className={`bg-gray-50 rounded-xl flex items-center justify-center ${sizes[position]} ${className}`}>
      <span className="text-xs text-gray-400">Advertisement</span>
    </div>
  );
}
