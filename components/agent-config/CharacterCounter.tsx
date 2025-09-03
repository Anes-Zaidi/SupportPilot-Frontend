interface CharacterCounterProps {
  current: number;
  max: number;
  className?: string;
}

export default function CharacterCounter({ current, max, className = "" }: CharacterCounterProps) {
  const percentage = (current / max) * 100;
  const isNearLimit = percentage >= 80;
  const isAtLimit = current >= max;

  return (
    <div className={`flex items-center justify-between text-xs ${className}`}>
      <span className={`${isAtLimit ? 'text-red-600' : isNearLimit ? 'text-yellow-600' : 'text-gray-500'}`}>
        {current}/{max} characters
      </span>
      {isNearLimit && (
        <span className={`${isAtLimit ? 'text-red-600' : 'text-yellow-600'}`}>
          {isAtLimit ? 'Character limit reached' : 'Approaching limit'}
        </span>
      )}
    </div>
  );
}
