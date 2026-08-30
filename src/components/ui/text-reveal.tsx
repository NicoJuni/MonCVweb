"use client";

import { FC, ReactNode, useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";

import { cn } from "@/lib/utils";

interface TextRevealByWordProps {
  text: string;
  className?: string;
}

const TextRevealByWord: FC<TextRevealByWordProps> = ({
  text,
  className,
}) => {
  const targetRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const lines = text.split("\n").map((line) => line.split(" "));
  const totalWords = lines.reduce((acc, l) => acc + l.length, 0);
  const lineStartIndexes: number[] = [];
  let cursor = 0;
  for (const line of lines) {
    lineStartIndexes.push(cursor);
    cursor += line.length;
  }

  return (
    <div ref={targetRef} className={cn("relative z-0 h-[210vh] md:h-[320vh]", className)}>
      <div
        className={
          "sticky top-0 mx-auto flex h-screen max-w-4xl items-center bg-transparent px-[1rem] py-[5rem]"
        }
      >
        <p
          className={
            "flex flex-wrap p-5 font-sans font-medium text-fg leading-[1.15] tracking-[-0.022em] text-[clamp(24px,3.4vw,52px)] md:p-8 lg:p-10"
          }
        >
          {lines.map((lineWords, lineIdx) => (
            <span key={`line-${lineIdx}`} className="contents">
              {lineIdx > 0 && (
                <span aria-hidden="true" className="block h-0 basis-full" />
              )}
              {lineWords.map((word, j) => {
                const i = lineStartIndexes[lineIdx] + j;
                const start = i / totalWords;
                const end = start + 1 / totalWords;
                return (
                  <Word
                    key={`${lineIdx}-${j}`}
                    progress={scrollYProgress}
                    range={[start, end]}
                  >
                    {word}
                  </Word>
                );
              })}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
};

interface WordProps {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}

const Word: FC<WordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="xl:lg-3 relative mx-1 lg:mx-2.5">
      <span className={"absolute opacity-30"}>{children}</span>
      <motion.span
        style={{ opacity: opacity }}
        className={"text-fg"}
      >
        {children}
      </motion.span>
    </span>
  );
};

export { TextRevealByWord };
