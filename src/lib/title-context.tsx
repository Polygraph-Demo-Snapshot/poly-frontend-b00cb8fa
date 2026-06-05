import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { getTitle } from './data-access-products';

const DEFAULT_TITLE = 'PolyShopping';

const TitleContext = createContext<string>(DEFAULT_TITLE);

export function TitleProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState<string>(DEFAULT_TITLE);

  useEffect(() => {
    getTitle()
      .then(setTitle)
      .catch(() => setTitle(DEFAULT_TITLE));
  }, []);

  return (
    <TitleContext.Provider value={title}>{children}</TitleContext.Provider>
  );
}

export function useTitle(): string {
  return useContext(TitleContext);
}
