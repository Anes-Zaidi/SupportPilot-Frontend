function SectionHead({ title, color = "blue" }: { title: string, color?: string }) {
    return (
        <div className={`inline-block mb-4 px-3 py-1 bg-${color}-100 border border-${color}-200 rounded-full`}>
            <span className={`text-${color}-700 text-sm font-medium`}>
                {title}
            </span>
        </div>
    );
}

export default SectionHead;