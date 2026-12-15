import { createContext, useContext, useRef } from 'react';

interface RefContextProps {
  projects: React.RefObject<HTMLDivElement | null>;
  experience: React.RefObject<HTMLDivElement | null>;
  about: React.RefObject<HTMLDivElement | null>;
}

const RefContext = createContext<RefContextProps | null>(null);

function RefProvider({ children }: { children: React.ReactNode }) {
  const projectsRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  return (
    <RefContext.Provider
      value={{
        projects: projectsRef,
        experience: experienceRef,
        about: aboutRef,
      }}
    >
      {children}
    </RefContext.Provider>
  );
}

function useRefs() {
  const context = useContext(RefContext);
  if (!context) {
    throw new Error('useRefs must be used within RefProvider');
  }
  return context;
}

export { RefProvider, useRefs };
