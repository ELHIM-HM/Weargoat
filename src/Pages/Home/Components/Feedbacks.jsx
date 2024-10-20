import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { useLocation } from "react-router-dom";

const Feedbacks = ({ scrollSpeed = 5 }) => {
  const { t } = useTranslation();
  // Scroll speed as a prop
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const scrollContainer = containerRef.current;
    const scrollContent = contentRef.current;

    let lastTime = 0;

    // Adjust the frequency of scroll updates
    const scrollImages = (timestamp) => {
      if (!lastTime) lastTime = timestamp;
      const timeElapsed = timestamp - lastTime;

      if (timeElapsed > 1000 / (scrollSpeed * 60)) {
        // 60 is the default frame rate
        if (scrollContainer.scrollTop >= scrollContent.clientHeight / 2) {
          scrollContainer.scrollTop = 0;
        } else {
          scrollContainer.scrollTop += 1; // Move 1 pixel per frame
        }
        lastTime = timestamp;
      }

      requestAnimationFrame(scrollImages);
    };

    requestAnimationFrame(scrollImages);
  }, [scrollSpeed]); // Add scrollSpeed as a dependency

  const testimonials = [
    {
      src: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1729443339/feedback1_rkcknf.avif",
      alt: "Testimonial 1",
    },
    {
      src: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1729443340/feedback2_aqfovs.avif",
      alt: "Testimonial 2",
    },
    {
      src: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1729443341/feedback3_mcgeyi.avif",
      alt: "Testimonial 3",
    },
    {
      src: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1729443344/feedback4_ttdget.avif",
      alt: "Testimonial 4",
    },
    {
      src: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1729443339/feedback5_hy9du6.avif",
      alt: "Testimonial 5",
    },
    {
      src: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1729443341/feedback6_obfskt.avif",
      alt: "Testimonial 6",
    },
    {
      src: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1729443340/feedback7_yflne3.avif",
      alt: "Testimonial 7",
    },
    {
      src: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1729443340/feedback8_sfkds0.avif",
      alt: "Testimonial 8",
    },
    // Add more testimonials if needed
  ];

  const createColumns = () => {
    const columns = [[], [], []];
    let columnIndex = 0;

    for (let i = 0; i < testimonials.length; i++) {
      columns[columnIndex].push(testimonials[i]);
      columnIndex = (columnIndex + 1) % 3;
    }

    return columns;
  };

  const columns = createColumns();

  const TestimonialColumn = ({ images, gap, columnIndex }) => (
    <div className={`flex flex-col space-y-${gap}`}>
      {images.map((item, index) => (
        <img
          key={`${columnIndex}-${index}`}
          src={item.src}
          alt={item.alt}
          className="w-full h-auto rounded-lg"
        />
      ))}
    </div>
  );

  return (
    <section className="py-16 lg:py-8 bg-gray-100 mb-4">
      <h2 className="text-center text-2xl font-semibold mb-8">
        {t("feedback.title")}
      </h2>

      <div className="relative overflow-hidden " style={{ height: "500px" }}>
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-gray-100 to-transparent z-10"></div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-100 to-transparent z-10"></div>

        <div ref={containerRef} className="h-full overflow-y-hidden">
          <div
            ref={contentRef}
            className="grid  grid-cols-1 sm:grid-cols-2  md:grid-cols-3 gap-4 px-4"
          >
            {columns.map((column, index) => (
              <React.Fragment key={`column-${index}`}>
                <TestimonialColumn
                  images={column}
                  gap={4 + index * 2}
                  columnIndex={index}
                />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feedbacks;
