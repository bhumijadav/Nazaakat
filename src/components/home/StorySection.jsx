import { useEffect, useRef, useState } from 'react';
import { STORY_VIDEOS } from '../../data/catalog';
import { ChevronLeftIcon, ChevronRightIcon } from '../common/Icons';

export function StorySection() {
  const [storyIndex, setStoryIndex] = useState(0);
  const videoRefs = useRef([]);

  const goToSlide = (nextIndex) => {
    const wrapped = (nextIndex + STORY_VIDEOS.length) % STORY_VIDEOS.length;
    setStoryIndex(wrapped);
  };

  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === storyIndex) {
        vid.currentTime = 0;
        vid.play().catch(() => {
          /* autoplay may be deferred by browser policy */
        });
      } else {
        vid.pause();
      }
    });
  }, [storyIndex]);

  return (
    <section id="story" style={{ borderTop: '1px solid var(--line)' }}>
      <div className="section-head reveal">
        <p className="eyebrow center" style={{ justifyContent: 'center' }}>
          Our Story
        </p>
        <h2>Made By Hand, Meant To Last</h2>
        <p>
          From a single mood board to a finished piece — every Nazaakat item
          carries the same quiet, deliberate craft.
        </p>
      </div>
      <div className="story">
        <div className="story-img reveal">
          {STORY_VIDEOS.map((src, i) => (
            <video
              key={src}
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              src={src}
              className={i === storyIndex ? 'active' : ''}
              autoPlay={i === 0}
              muted
              loop
              playsInline
            />
          ))}
          <div className="story-slider-dots">
            {STORY_VIDEOS.map((src, i) => (
              <span
                key={src}
                className={i === storyIndex ? 'active' : ''}
                onClick={() => goToSlide(i)}
              />
            ))}
          </div>
          <div className="story-slider-arrows">
            <button
              type="button"
              id="storyPrev"
              aria-label="Previous video"
              onClick={() => goToSlide(storyIndex - 1)}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              id="storyNext"
              aria-label="Next video"
              onClick={() => goToSlide(storyIndex + 1)}
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
        <div className="reveal">
          <p>
            Every women has a unique story,and every outfit becomes a part of
            that journey.
          </p>
          <p>
            Nazaakat by Saniya was born from a dream to create a space where
            modesty and elagance exist in perfect harmony.We belive that
            dressing modesty is not about limiting your style - its about
            expressing your confidence, grace, and individuality in the most
            beautiful way
          </p>
          <p className="story-sign">— Saniya</p>
        </div>
      </div>
    </section>
  );
}
