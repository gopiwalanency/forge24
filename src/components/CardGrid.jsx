import Icon from './Icon.jsx';

// A row of icon cards. columns: how many sit side by side on desktop (3 or 4).
export default function CardGrid({ items, columns = 4 }) {
  return (
    <ul className={`bn-grid bn-4 ${columns === 3 ? 'bn-3 ' : ''}mt-12`}>
      {items.map((item) => (
        <li className="bn" key={item.title} data-reveal>
          <span className="bn-ic">
            <Icon name={item.icon} className="h-7 w-7" />
          </span>
          <h3 className="mt-5 font-display text-[1.75rem] uppercase leading-none text-white">{item.title}</h3>
          <p className="mt-2 text-[0.98rem] leading-relaxed text-bone/70">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
