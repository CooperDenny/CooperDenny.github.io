import RichText from '@/components/ui/RichText';

/** A plain bulleted list with short ink-rule markers. */
export default function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="bullets">
      {items.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}
