// Components
import { useState } from 'react';
import Carousel from 'react-img-carousel';
import 'react-img-carousel/lib/carousel.css';

// CSS
import styles from './ExperienceCard.module.css'

// Icons
import { IoIosSchool } from "react-icons/io";
import { MdOutlineWork } from "react-icons/md";
import { IoDocumentSharp } from "react-icons/io5";

// Properties
type type = "schoolar" | "professional"

interface ExperienceProps {
    type: type,
    title: string,
    timerange: string,
    about: string,
    images?: string[],
}

// Component
export default function ExperienceCard({ type, title, timerange, about, images }: ExperienceProps) {
    const [open, setOpen] = useState(false);
    const [ready, setReady] = useState(false);
    const [zoomed, setZoomed] = useState<string | null>(null);

    const photos = images ?? [];
    const hasImages = photos.length > 0;

    const openModal = () => {
        if (hasImages) setOpen(true);
    };

    const closeModal = () => {
        setOpen(false);
        setReady(false);
        setZoomed(null);
    };

    return (
        <>
            <div
                className={`${styles.container} ${hasImages ? styles.clickable : ""}`}
                title={title}
                role={hasImages ? "button" : undefined}
                tabIndex={hasImages ? 0 : undefined}
                aria-haspopup={hasImages ? "dialog" : undefined}
                onClick={openModal}
                onKeyDown={e => {
                    if (hasImages && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        openModal();
                    }
                }}
            >
                <div className={styles.experience}>
                    <span>{type == "schoolar" ? <IoIosSchool /> : <MdOutlineWork />}</span> <span>{title}{ images != null && <IoDocumentSharp /> }</span> <span style={{ opacity: ".6" }}>{timerange}</span>
                </div>
                <text>{about}</text>
            </div>

            {open && (
                <dialog
                    ref={el => {
                        if (el && !el.open) {
                            el.showModal();
                            setReady(true);
                        }
                    }}
                    className={styles.modal}
                    aria-label={title}
                    onClose={closeModal}
                    onClick={e => {
                        // backdrop click
                        if (e.target === e.currentTarget) closeModal();
                    }}
                >
                    <div className={styles.modalContent}>
                        <button type="button" className={styles.close} onClick={closeModal} aria-label="Close">
                            ✕
                        </button>

                        {ready && (
                            <div className={styles.viewer}>
                                <Carousel viewportWidth="100%" cellPadding={5} draggable={false}>
                                    {photos.map((src, i) => (
                                        <button type="button" key={src} className={styles.slide} onClick={() => setZoomed(src)}>
                                            <img src={src} alt={`${title} ${i + 1}`} />
                                        </button>
                                    ))}
                                </Carousel>

                                {zoomed && (
                                    <button type="button" className={styles.zoom} onClick={() => setZoomed(null)} aria-label="Zoom out">
                                        <img src={zoomed} alt={title} />
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </dialog>
            )}
        </>
    )
}