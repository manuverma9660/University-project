"use client";

import { useState } from "react";
import { SiteIcon } from "@/components/site-icon";
import styles from "@/components/utility-pages.module.css";

export function FaqAccordion({ items }: { items: [string, string][] }) {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());

  function toggle(index: number) {
    setOpenItems(current => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  const columns = [items.slice(0, Math.ceil(items.length / 2)), items.slice(Math.ceil(items.length / 2))];
  let questionIndex = 0;

  return <div className={styles.faqList}>
    {columns.map((column, columnIndex) => <div className={styles.faqColumn} key={columnIndex}>
      {column.map(([question, answer]) => {
        const index = questionIndex++;
        const isOpen = openItems.has(index);
        const answerId = `faq-answer-${index}`;
        const questionId = `faq-question-${index}`;

        return <article className={styles.faqItem} key={question}>
          <h3>
            <button className={styles.faqQuestion} id={questionId} type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => toggle(index)}>
              <span>{question}</span>
              <span className={styles.faqToggle} aria-hidden="true"><SiteIcon name="plus" /></span>
            </button>
          </h3>
          <div className={`${styles.faqAnswer} ${isOpen ? styles.faqAnswerOpen : ""}`} id={answerId} role="region" aria-labelledby={questionId} aria-hidden={!isOpen}>
            <div className={styles.faqAnswerInner}><p>{answer}</p></div>
          </div>
        </article>;
      })}
    </div>)}
  </div>;
}
