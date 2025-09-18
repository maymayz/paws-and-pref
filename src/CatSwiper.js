import React, { useEffect, useRef, useState } from 'react';
import './CatSwiper.css';

const CAT_COUNT = 10;
const CAT_API = `https://cataas.com/cat?json=true`;

function getCatUrls(count) {
    return Promise.all(
        Array.from({ length: count }).map(async () => {
            const res = await fetch(CAT_API);
            const data = await res.json();
            return data.url.startsWith('http') ? data.url : `https://cataas.com${data.url}`;
        })
    );
}

const CatSwiper = ({ onComplete }) => {
    const [catUrls, setCatUrls] = useState([]);
    const [current, setCurrent] = useState(0);
    const [liked, setLiked] = useState([]);
    const [anim, setAnim] = useState(null);
    const cardRef = useRef(null);
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);
    const minSwipeDistance = 50;
    const [mouseDown, setMouseDown] = useState(null);
    const [mouseUp, setMouseUp] = useState(null);

    useEffect(() => {
        getCatUrls(CAT_COUNT).then(setCatUrls);
    }, []);

    const handleSwipe = (dir) => {
        setAnim({ dir, idx: current });
        setTimeout(() => {
            if (dir === 'right') setLiked([...liked, catUrls[current]]);
            if (current + 1 < catUrls.length) {
                setCurrent(current + 1);
            } else {
                onComplete(liked.concat(dir === 'right' ? [catUrls[current]] : []));
            }
            setAnim(null);
        }, 300);
    };

    // Mobile events
    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;
        if (isLeftSwipe) handleSwipe('left');
        else if (isRightSwipe) handleSwipe('right');
        // no else as it means not a swipe
    };

    // Desktop events
    const onMouseDown = (e) => {
        e.preventDefault();
        setMouseUp(null);
        setMouseDown(e.clientX);
    };

    const onMouseMove = (e) => {
        if (mouseDown !== null) {
            e.preventDefault();
            setMouseUp(e.clientX);
        }
    };

    const onMouseUp = (e) => {
        e.preventDefault();
        if (mouseDown === null || mouseUp === null) return;
        const distance = mouseDown - mouseUp;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;
        if (isLeftSwipe) handleSwipe('left');
        else if (isRightSwipe) handleSwipe('right');
        setMouseDown(null);
        setMouseUp(null);
    };

    if (!catUrls.length) return <div className="cat-loading">Loading cats...</div>;
    if (current >= catUrls.length) return null;

    return (
        <div className="cat-swiper-container">
            {catUrls.map((url, idx) =>
                idx === current ? (
                    <div
                        key={url}
                        className={`cat-card${anim ? ` swipe-${anim.dir}` : ''}`}
                        ref={cardRef}
                        onTouchStart={onTouchStart}
                        onTouchMove={onTouchMove}
                        onTouchEnd={onTouchEnd}
                        onMouseDown={onMouseDown}
                        onMouseMove={onMouseMove}
                        onMouseUp={onMouseUp}
                    >
                        <img src={url} alt="Cat" draggable={false} />
                        <div className="cat-actions cat-actions-info">
                            <span>Swipe left/right (or drag) to dislike/like</span>
                        </div>
                    </div>
                ) : null
            )}
            <div className="cat-progress">{current + 1} / {catUrls.length}</div>
        </div>
    );
};

export default CatSwiper;