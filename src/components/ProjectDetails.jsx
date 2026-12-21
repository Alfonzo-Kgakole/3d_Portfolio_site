import React, { useEffect } from "react";
import { motion } from "framer-motion";

function ProjectDetails({
  title,
  description,
  subDescription,
  tags,
  image,
  href,
  closeModel,
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full p-4 overflow-hidden backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative flex flex-col w-full max-w-2xl max-h-[90vh] overflow-hidden border shadow-sm rounded-2xl bg-linear-to-l from-midnight to-navy border-white/10"
      >
        <button
          onClick={closeModel}
          className="absolute z-10 p-2 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-500"
        >
          <img src="/assets/close.svg" alt="Close" className="w-6 h-6" />
        </button>

        <img
          src={image}
          alt={title}
          className="w-full shrink-0 rounded-t-2xl"
        />

        <div className="flex-1 p-6 overflow-y-auto sm:p-8">
          <h5 className="mb-2 text-2xl font-bold text-white">{title}</h5>
          <p className="mb-3 font-normal text-neutral-400">{description}</p>
          {subDescription?.map((subDesc, index) => (
            <p key={index} className="mb-3 font-normal text-neutral-400">
              {subDesc}
            </p>
          ))}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              {tags.map((tag) => (
                <img
                  key={tag.id}
                  src={tag.path}
                  alt={tag.name}
                  className="rounded-lg size-10 hover-animation"
                />
              ))}
            </div>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium cursor-pointer hover-animation"
            >
              View Project
              <img src="/assets/arrow-up.svg" alt="" className="size-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default ProjectDetails;