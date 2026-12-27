'use client';

import { useEffect, useState } from 'react';

const links = [
  ['projeto', 'Projeto'],
  ['automacao', 'Robô e IA'],
  ['tecnologias', 'Tecnologias'],
  ['contato', 'Contato'],
] as const;

/** No computador fica no topo; no celular, fixo no rodapé, ao alcance do polegar. */
export function SiteNav() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)).filter((item) => item !== null);
    const update = () => {
      const line = window.innerHeight * 0.45;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = sections.filter((section) => section.getBoundingClientRect().top <= line);
      setActive(atEnd ? 'contato' : (passed.at(-1)?.id ?? ''));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <nav className="site-nav" aria-label="Navegação principal">
      {links.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
      ))}
    </nav>
  );
}
