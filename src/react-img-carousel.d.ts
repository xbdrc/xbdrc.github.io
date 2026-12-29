declare module 'react-img-carousel' {
    import type { ComponentType, ReactNode } from 'react';

    interface CarouselProps {
        children?: ReactNode;
        viewportWidth?: string;
        cellPadding?: number;
        draggable?: boolean;
        [prop: string]: unknown; // any other carousel option
    }

    const Carousel: ComponentType<CarouselProps>;
    export default Carousel;
}