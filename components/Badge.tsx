import { useImmediateAnimation } from "@/hooks/useImmediateAnimation";


export default function Badge({title} : {title : string }) {
    
    const { getAnimationClasses } = useImmediateAnimation();
    
    return (
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6 mx-auto lg:mx-0 ${getAnimationClasses()}`}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <span>{title}</span>
        </div>
    )
}