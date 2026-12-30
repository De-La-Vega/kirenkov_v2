import noise from '../../assets/bg-body.webp';

/** Paper-like noise over the whole page. */
export const Overlay = () => (
    <div
        className="pointer-events-none fixed top-0 left-0 z-9 h-screen w-screen"
        style={{ backgroundImage: `url(${noise})` }}
        aria-hidden="true"
    />
);
