"use client";

import { useId, useState } from "react";
import { SiteIcon } from "@/components/site-icon";
import styles from "./about-page.module.css";

type Question = {
  question: string;
  answer: string;
};

export function AboutQuestionsAccordion({ items }: { items: Question[] }) {
  const id = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return <div className={styles.questionsAccordion}>
    {items.map((item, index) => {
      const isOpen = openIndex === index;
      const questionId = `${id}-question-${index}`;
      const answerId = `${id}-answer-${index}`;

      return <section className={`${styles.questionItem}${isOpen ? ` ${styles.questionItemOpen}` : ""}`} key={item.question}>
        <h3>
          <button
            className={styles.questionButton}
            type="button"
            id={questionId}
            aria-expanded={isOpen}
            aria-controls={answerId}
            onClick={() => setOpenIndex(current => current === index ? null : index)}
          >
            <span>{item.question}</span>
            <span className={styles.questionToggle} aria-hidden="true"><SiteIcon name="plus" /></span>
          </button>
        </h3>
        <div
          className={styles.questionAnswer}
          id={answerId}
          role="region"
          aria-labelledby={questionId}
          aria-hidden={!isOpen}
          inert={!isOpen}
        >
          <div className={styles.questionAnswerInner}><p>{item.answer}</p></div>
        </div>
      </section>;
    })}
  </div>;
}
