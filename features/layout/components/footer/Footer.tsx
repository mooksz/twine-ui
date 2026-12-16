import css from './Footer.module.scss';
import { FooterElement } from '../footer-element/FooterElement';

export function Footer() {
    return <FooterElement className={css.footer}>Footer</FooterElement>;
}
