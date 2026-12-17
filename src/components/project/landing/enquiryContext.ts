import { createContext, useContext } from 'react';
import type { FormIntent } from '../../form/SiteVisitForm';

export const EnquiryContext = createContext<(intent?: FormIntent) => void>(() => {});

/** Opens the project-page enquiry popup (site visit by default, or a brochure request). */
export const useEnquiry = () => useContext(EnquiryContext);
