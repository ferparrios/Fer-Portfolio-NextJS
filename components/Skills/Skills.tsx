import Image from "next/image";
import webProgramming from "../../public/images/web-programming.png";
import mobileDevelopment from "../../public/images/mobile-development.png";
import api from "../../public/images/api.png";
import { useState } from "react";
import styles from "./Skills.module.css";
import { es } from "i18n/es";
import { en } from "i18n/en";
import { fr } from "i18n/fr";
import { useRouter } from "next/router";

export const Skills = () => {
  const { locale } = useRouter();
  const [paused, setPaused] = useState(false);
  const copy = locale === "en-US" ? en : locale === "fr-CA" ? fr : es;
  const skills = [
    {
      title: copy.skill1title,
      img: webProgramming,
      stack: [
        "HTML",
        "CSS",
        "Tailwind CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Angular",
      ],
    },
    {
      title: copy.skill2title,
      img: mobileDevelopment,
      stack: [
        "React Native",
        "TypeScript",
        "Flutter",
        "Dart",
        "Kotlin",
        "Android Studio",
        "Swift",
        "Xcode",
      ],
    },
    {
      title: copy.skill3title,
      img: api,
      stack: ["Python", "Django", "Flask", "Go", "Docker", "AWS", "MySQL", "MongoDB"],
    },
    {
      title: copy.skill4title,
      img: api,
      stack: ["RAG", "LLM's", "OpenAI", "Anthropic", "Cursor"],
    },
  ];

  return (
    <section aria-label={copy.skillsTilte} className="my-10 md:mb-20">
      <div className={styles.viewport}>
        <div className={styles.track} data-paused={paused}>
          {[0, 1].map((group) => (
            <div className={styles.group} key={group} aria-hidden={group === 1}>
              {skills.map(({ title, img, stack }) => (
                <article
                  key={title}
                  className="rounded-3xl border-2 px-6 py-6 shadow-sm lg:px-10"
                >
                  <h3 className="text-center text-xl font-semibold underline">
                    {title}
                  </h3>
                  <Image className="mx-auto my-6 w-28" src={img} sizes="112px" alt="" />
                  <p className="mb-2 text-xl font-bold">Stack:</p>
                  <ul className="flex flex-wrap gap-2">
                    {stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-md bg-black px-2 py-0.5 text-sm font-medium text-white"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ))}
        </div>
        <button
          type="button"
          className={styles.control}
          aria-label={paused ? copy.resumeSkills : copy.pauseSkills}
          onClick={() => setPaused((value) => !value)}
        >
          <span>{paused ? copy.resumeSkills : copy.pauseSkills}</span>
        </button>
      </div>
    </section>
  );
};
