import { useEffect, useRef, useState } from 'react';
import ProjectImage from './ProjectImage.jsx';

/** First screenshot as a static image, swapped for the slider when near the viewport. */
const ProjectMedia = ({ id, images, title }) => {
  const ref = useRef(null);
  const [Slider, setSlider] = useState(null);
  const hasMultiple = images.length > 1;

  useEffect(() => {
    if (!hasMultiple) return undefined;

    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import('./ProjectSlider.jsx')
          .then((module) => {
            if (!cancelled) setSlider(() => module.default);
          })
          // The first screenshot stays if the chunk cannot be fetched
          .catch(() => {});
      },
      { rootMargin: '600px 0px' }
    );

    observer.observe(ref.current);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [hasMultiple]);

  return (
    <div className="project-media" ref={ref}>
      {Slider ? (
        <Slider id={id} images={images} title={title} />
      ) : (
        images.length > 0 && (
          <div className="project-slider">
            <ProjectImage image={images[0]} alt={`${title} 1`} />
          </div>
        )
      )}
    </div>
  );
};

export default ProjectMedia;
