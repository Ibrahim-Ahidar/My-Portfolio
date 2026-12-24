import { useCallback, useState } from 'react';

// Rendered width of a project screenshot, measured from the card layout
const SIZES =
  '(min-width: 1200px) 560px, (min-width: 901px) calc(54.5vw - 93px), ' +
  '(min-width: 769px) calc(100vw - 116px), (min-width: 481px) calc(100vw - 92px), ' +
  '(max-width: 408px) 340px, calc(100vw - 68px)';

// Lets the slider show an already loaded image again without a skeleton flash
const loadedImages = new Set();

const ProjectImage = ({ image, alt }) => {
  const [wasLoaded] = useState(() => loadedImages.has(image.src));
  const [loaded, setLoaded] = useState(wasLoaded);

  const markLoaded = useCallback(() => {
    loadedImages.add(image.src);
    setLoaded(true);
  }, [image.src]);

  // An image can finish loading before hydration, so onLoad never fires
  const checkComplete = useCallback(
    (node) => {
      if (node?.complete && node.naturalWidth > 0) markLoaded();
    },
    [markLoaded]
  );

  return (
    <div className="project-image-wrap">
      {!loaded && <div className="skeleton-loader" aria-hidden="true" />}
      <img
        ref={checkComplete}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={wasLoaded ? 'eager' : 'lazy'}
        decoding={wasLoaded ? 'sync' : 'async'}
        sizes={SIZES}
        srcSet={image.srcSet}
        src={image.src}
        onLoad={markLoaded}
        className={loaded ? 'is-loaded' : ''}
      />
    </div>
  );
};

export default ProjectImage;
