"use client";

import { useId, useState } from "react";

type Props = {
  items: [string, string][];
  itemClassName: string;
  questionClassName: string;
  iconClassName: string;
  answerClassName: string;
  answerInnerClassName: string;
  openClassName: string;
  answerOpenClassName: string;
};

export function FaqAccordion({ items, itemClassName, questionClassName, iconClassName, answerClassName, answerInnerClassName, openClassName, answerOpenClassName }: Props) {
  const id = useId();
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());

  function toggle(index: number) {
    setOpenItems(current => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return <div>
    {items.map(([question, answer], index) => {
      const isOpen = openItems.has(index);
      const answerId = `${id}-answer-${index}`;
      return <div className={itemClassName} key={question}>
        <button className={questionClassName} type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => toggle(index)}>
          <span>{question}</span>
          <span className={`${iconClassName} ${isOpen ? openClassName : ""}`} aria-hidden="true">+</span>
        </button>
        <div className={`${answerClassName} ${isOpen ? answerOpenClassName : ""}`} id={answerId} aria-hidden={!isOpen}>
          <div className={answerInnerClassName}><p>{answer}</p></div>
        </div>
      </div>;
    })}
  </div>;
}
