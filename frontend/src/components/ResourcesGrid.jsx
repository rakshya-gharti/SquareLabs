import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import image1 from "../assets/Resource/BackOne.png";
import image2 from "../assets/Resource/BackTwo.png";
import image3 from "../assets/Resource/BackThree.png";
import image4 from "../assets/Resource/BackFour.png";
import image5 from "../assets/Resource/BackFive.png";
import image6 from "../assets/Resource/BackSix.png";
import { FaArrowRight } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const articles = [
  {
    image: image1,
    date: "12 Jun, 2026",
    title: "Why User Experience Matters More Than Ever",
    description:
      "In a saturated market, UX is no longer a luxury—it's the primary differentiator between successful products.",
  },
  {
    image: image2,
    date: "4 Jun, 2026",
    title: "Building Scalable Web Applications",
    description:
      "Mastering the architecture required to handle millions of users without compromising speed.",
  },
  {
    image: image3,
    date: "27 May, 2026",
    title: "What Makes a Successful Mobile Application?",
    description:
      "Understanding the psychological factors that drive user engagement and retention.",
  },
  {
    image: image4,
    date: "17 May, 2026",
    title: "How AI Is Changing Business Software Development",
    description:
      "Exploring autonomous systems and how developers can leverage AI-driven coding assistants.",
  },
  {
    image: image5,
    date: "9 May, 2026",
    title: "Why Businesses Need Digital Transformation in 2026",
    description:
      "Analyzing the future landscape of commerce and why legacy systems are becoming liabilities.",
  },
  {
    image: image6,
    date: "26 Apr, 2026",
    title: "How AI Is Transforming Modern Digital Products",
    description:
      "Discover how artificial intelligence is becoming a foundational technology.",
  },
];

export default function ResourcesGrid() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".resource-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 70,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reset",
            },
          }
        );
      });

      gsap.fromTo(
        ".load-btn",
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".load-btn",
            start: "top 90%",
            toggleActions: "play none none reset",
          },
        }
      );

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 mx-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article, index) => (
          <div
            key={index}
            className="resource-card rounded-2xl overflow-hidden border-none shadow-sm flex flex-col transition-all duration-300 ease-out  hover:shadow-xl hover:-translate-y-5"
          >
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-60 object-cover"
            />

            <div className="p-6 flex flex-col flex-1">
              <p className="text-sm text-gray-500">{article.date}</p>

              <h3 className="text-2xl text-black font-bold mt-3">
                {article.title}
              </h3>

              <p className="text-gray-600 mt-3 flex-1">
                {article.description}
              </p>

              <button className="group flex items-center gap-2 text-green-600 mt-6">
                Read Article
                <FaArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-16">
        <button className="load-btn bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full transition">
          Load More Articles
        </button>
      </div>
    </section>
  );
}