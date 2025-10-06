import { KeyTypeSelector } from './KeyTypeSelector';
import { CreateKeyButton } from './CreateKeyButton';

interface KeyActionsProps {
  selectedType: 'anon' | 'private';
  onTypeChange: (type: 'anon' | 'private') => void;
  onCreateKey: () => void;
  isCreating: boolean;
  disabled: boolean;
}

export const KeyActions = ({
  selectedType,
  onTypeChange,
  onCreateKey,
  isCreating,
  disabled
}: KeyActionsProps) => {
  return (
    <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-lg p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-200">Create New Key:</span>
            <KeyTypeSelector
              selectedType={selectedType}
              onTypeChange={onTypeChange}
              disabled={isCreating}
            />
          </div>
          <div className="text-xs text-slate-300 bg-slate-600/50 px-2 py-1 rounded">
            {selectedType === 'anon' ? 'Safe for public use' : 'Keep secure, server-side only'}
          </div>
        </div>
        <CreateKeyButton
          onClick={onCreateKey}
          disabled={disabled}
          isCreating={isCreating}
        />
      </div>
    </div>
  );
};
