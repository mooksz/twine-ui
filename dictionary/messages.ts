import { FOOTER } from '@/features/layout/dictionary/footer';
import { HEADER } from '@/features/layout/dictionary/header';
import { MAIN_NAVIGATION } from '@/features/layout/dictionary/main-navigation';
import { ALERT } from './alert';
import { CLEAR_BUTTON } from './clear-button';
import { CLOSE_BUTTON } from './close-button';
import { CONTACT_ACTIONS } from './contact-actions';
import { DATE_PICKER } from './date-picker';
import { DIALOG } from './dialog';
import { DRAWER } from './drawer';
import { ERRORS } from './errors';
import { FILTER_PILL } from './filter-pill';
import { LABEL } from './label';
import { LINK } from './link';
import { MOBILE_NAVIGATION } from './mobile-navigation';
import { NUMBER_INPUT } from './number-input';
import { PAGINATION } from './pagination';
import { RATING } from './rating';
import { SELECT } from './select';
import { SKIP_LINK } from './skip-link';
import { SOCIALS } from './socials';
import { TIME_INPUT } from './time-input';
import { TOAST } from './toast';

/**
 * Every namespace dictionary() can look up, the shared ones (dictionary/) and each
 * feature's (features/<feature>/dictionary/). The only root file that imports from features.
 */
export const MESSAGES = {
    alert: ALERT,
    clearButton: CLEAR_BUTTON,
    closeButton: CLOSE_BUTTON,
    contactActions: CONTACT_ACTIONS,
    datePicker: DATE_PICKER,
    dialog: DIALOG,
    drawer: DRAWER,
    errors: ERRORS,
    filterPill: FILTER_PILL,
    footer: FOOTER,
    header: HEADER,
    label: LABEL,
    link: LINK,
    mainNavigation: MAIN_NAVIGATION,
    mobileNavigation: MOBILE_NAVIGATION,
    numberInput: NUMBER_INPUT,
    pagination: PAGINATION,
    rating: RATING,
    select: SELECT,
    skipLink: SKIP_LINK,
    socials: SOCIALS,
    timeInput: TIME_INPUT,
    toast: TOAST,
} as const;
