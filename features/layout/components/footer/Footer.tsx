import { Mail, PhoneCall } from 'lucide-react';
import { Column } from '@/components/atoms/grid/column/Column';
import { Container } from '@/components/atoms/grid/container/Container';
import { Row } from '@/components/atoms/grid/row/Row';
import { Link } from '@/components/atoms/link/Link';
import { Separator } from '@/components/atoms/separator/Separator';
import { CONTACT } from '@/consts/contact';
import { SOCIALS } from '@/consts/socials';
import { dictionary } from '@/dictionary/dictionary';
import { LEGAL_ROUTES } from '../../consts/legal-routes';
import { BrandIcon } from '@/components/atoms/brand-icon/BrandIcon';
import { LogoLink } from '@/components/atoms/logo-link/LogoLink';
import css from './Footer.module.scss';
import { FooterElement } from '../footer-element/FooterElement';

export function Footer() {
    return (
        <FooterElement className={css.footer}>
            <Container>
                <Row justifyTablet="between" alignTablet="center" className={css.top}>
                    <Column spanTablet="auto">
                        <LogoLink className={css['logo-link']} />
                    </Column>
                    <Column spanTablet="auto">
                        <ul className={css.socials}>
                            <li>
                                <Link
                                    href={`https://www.instagram.com/${SOCIALS.instagram}`}
                                    variant="link"
                                    iconOnly
                                    icon={<BrandIcon brand="instagram" />}
                                    aria-label={dictionary('socials.instagram')}
                                    className={css['social-link']}
                                />
                            </li>
                            <li>
                                <Link
                                    href={`https://www.tiktok.com/@${SOCIALS.tiktok}`}
                                    variant="link"
                                    iconOnly
                                    icon={<BrandIcon brand="tiktok" />}
                                    aria-label={dictionary('socials.tiktok')}
                                    className={css['social-link']}
                                />
                            </li>
                            <li>
                                <Link
                                    href={`https://www.facebook.com/${SOCIALS.facebook}`}
                                    variant="link"
                                    iconOnly
                                    icon={<BrandIcon brand="facebook" />}
                                    aria-label={dictionary('socials.facebook')}
                                    className={css['social-link']}
                                />
                            </li>
                        </ul>
                    </Column>
                </Row>
                <Separator />
                <Row justifyLaptop="between" alignLaptop="center" className={css.bottom}>
                    <Column spanLaptop="auto">
                        <nav aria-label={dictionary('footer.legalNavigation')}>
                            <ul className={css['legal-links']}>
                                <li>
                                    <Link
                                        href={LEGAL_ROUTES.termsAndConditions}
                                        variant="link"
                                        className={css['legal-link']}
                                    >
                                        {dictionary('footer.legalLinks.termsAndConditions')}
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={LEGAL_ROUTES.privacyPolicy}
                                        variant="link"
                                        className={css['legal-link']}
                                    >
                                        {dictionary('footer.legalLinks.privacyPolicy')}
                                    </Link>
                                </li>
                                <li>
                                    <Link href={LEGAL_ROUTES.cookiePolicy} variant="link" className={css['legal-link']}>
                                        {dictionary('footer.legalLinks.cookiePolicy')}
                                    </Link>
                                </li>
                                <li>
                                    <Link href={LEGAL_ROUTES.contact} variant="link" className={css['legal-link']}>
                                        {dictionary('footer.legalLinks.contact')}
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </Column>
                    <Column spanLaptop="auto">
                        <ul className={css.actions}>
                            <li>
                                <Link
                                    href={`tel:${CONTACT.phone}`}
                                    variant="secondary"
                                    icon={<PhoneCall />}
                                    className={css.action}
                                >
                                    {dictionary('contactActions.call')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={`mailto:${CONTACT.email}`}
                                    variant="secondary"
                                    icon={<Mail />}
                                    className={css.action}
                                >
                                    {dictionary('contactActions.mail')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={`https://wa.me/${CONTACT.whatsApp}`}
                                    variant="primary"
                                    icon={<BrandIcon brand="whatsApp" />}
                                    className={css.action}
                                >
                                    {dictionary('contactActions.whatsApp')}
                                </Link>
                            </li>
                        </ul>
                    </Column>
                </Row>
            </Container>
        </FooterElement>
    );
}
