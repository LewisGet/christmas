import { useEffect, useState } from 'react';

function readParams()
{
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const searchParams = new URLSearchParams(window.location.search);
  return { hashParams, searchParams };
}

function readName()
{
  const { hashParams, searchParams } = readParams();
  return (hashParams.get('name') || searchParams.get('name') || '').trim();
}

function readFlag(key)
{
  const { hashParams, searchParams } = readParams();
  return hashParams.get(key) === 'true' || searchParams.get(key) === 'true';
}

export function useHashName()
{
  const [name, setName] = useState(readName);
  const [debug, setDebug] = useState(() => readFlag('debug'));
  const [blood, setBlood] = useState(() => readFlag('blood'));

  useEffect(() => {
    const onHashChange = () =>
    {
      setName(readName());
      setDebug(readFlag('debug'));
      setBlood(readFlag('blood'));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = name ? `${name}，聖誕快樂！` : '聖誕快樂！';
  }, [name]);

  const updateName = (next) =>
  {
    const trimmed = next.trim();
    const params = new URLSearchParams();
    if (trimmed)
    {
      params.set('name', trimmed);
    }
    if (debug)
    {
      params.set('debug', 'true');
    }
    if (blood)
    {
      params.set('blood', 'true');
    }
    window.location.hash = params.toString();
    setName(trimmed);
  };

  return { name, debug, blood, updateName };
}
