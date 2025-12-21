/**
 * 
 * @param title - The title of the section
 * @param description - The description of the section
 * @param icon - The icon of the section (the color must be set from the parent component)
 * @param color - The color of the section
 * @returns A section header component
 */
export default function InputSectionHeader({ title, description , icon , color  = "blue"}: { title: string, description: string, icon: React.ReactNode | React.ComponentType<any>, color: string }) {
  const renderIcon = () => {
    if (!icon) return null;
    if (typeof icon === 'function') {
      const Icon = icon;
      return <Icon className="w-5 h-5" />;
    }
    return icon;
  };

  return (
    <div className={`p-3 bg-${color}-900/30 rounded-xl flex items-center gap-3`}>
        <div className={`p-2 bg-${color}-900/30 rounded-xl`}>{renderIcon()}</div>
        <div className="flex-1">
            <h2 className="text-xl font-bold text-white">{title}</h2>
            <p className="text-slate-300 text-sm">{description}</p>
        </div>
    </div>
  );
}