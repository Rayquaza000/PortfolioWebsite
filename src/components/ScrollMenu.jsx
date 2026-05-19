import { useEffect, useRef, useState } from "react";

export default function ScrollMenu() {
    const items = ["Home", "Skills", "Projects", "Experience", "Contact"];
  const [active, setActive] = useState("Home");
  const containerRef = useRef(null);

  useEffect(() => {
    const options = {
      root: containerRef.current,
      threshold: 0.6,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.dataset.name);
        }
      });
    }, options);

    const elements = document.querySelectorAll(".menu-item");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div
  ref={containerRef}
  className="h-64 w-64 overflow-y-scroll scroll-smooth snap-y snap-mandatory bg-black border border-gray-700 rounded-xl p-2"
>
      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item}
            data-name={item}
            className={`
  menu-item snap-center h-20 flex items-center justify-center rounded-lg
  transition-all duration-300
  ${active === item
    ? "bg-yellow-500 text-black scale-105"
    : "bg-gray-900 text-gray-500"}
`}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}