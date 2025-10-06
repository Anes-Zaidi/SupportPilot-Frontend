interface KeyTypeSelectorProps {
  selectedType: 'anon' | 'private';
  onTypeChange: (type: 'anon' | 'private') => void;
  disabled?: boolean;
}

export const KeyTypeSelector = ({ selectedType, onTypeChange, disabled = false }: KeyTypeSelectorProps) => {
  return (
    <select
      value={selectedType}
      onChange={(e) => onTypeChange(e.target.value as 'anon' | 'private')}
      disabled={disabled}
      className="px-3 py-2 bg-slate-700 text-white text-sm rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <option value="private">Private Key</option>
      <option value="anon">Anonymous Key</option>
    </select>
  );
};

