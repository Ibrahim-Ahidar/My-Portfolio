import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import ProjectImage from './ProjectImage.jsx';

// Loaded on demand by ProjectCard, only for projects with several images
const ProjectSlider = ({ id, images, title }) => (
  <Swiper
    spaceBetween={0}
    slidesPerView={1}
    autoplay={{ delay: 3500, disableOnInteraction: false }}
    loop
    modules={[Autoplay, Pagination]}
    pagination={{ clickable: true }}
    className="project-slider"
    observer
    observeParents
  >
    {images.map((image, i) => (
      <SwiperSlide key={`${id}-${i}`}>
        <ProjectImage image={image} alt={`${title} ${i + 1}`} />
      </SwiperSlide>
    ))}
  </Swiper>
);

export default ProjectSlider;
