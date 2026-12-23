import { splitEmphasis } from '@/lib/format';

/** One line of copy in which `**double asterisks**` mark the result a skimming reader should catch. */
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {splitEmphasis(text).map((part, i) => (part.strong ? <strong key={i}>{part.text}</strong> : part.text))}
    </>
  );
}
