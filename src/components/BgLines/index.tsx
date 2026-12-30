const LINE_DELAYS = ['0s', '2s', '4s'];

export const BgLines = () => (
    <div className="pointer-events-none fixed inset-y-0 right-(--scrollbar-width) left-0 z-0 flex" aria-hidden="true">
        {LINE_DELAYS.map((delay) => (
            <div key={delay} className="relative min-w-1/4 border-r border-line">
                <span
                    className="absolute -top-[80px] -right-px h-[80px] w-px animate-bg-line bg-linear-to-b from-transparent to-primary opacity-70 dark:opacity-30"
                    style={{ animationDelay: delay }}
                />
            </div>
        ))}
    </div>
);
