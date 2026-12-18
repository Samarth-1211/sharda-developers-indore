import { createContext, useContext } from 'react';

export const EnquiryContext = createContext<() => void>(() => {});

/** Opens the project-page site-visit popup. */
export const useEnquiry = () => useContext(EnquiryContext);
