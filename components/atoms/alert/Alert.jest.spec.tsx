// Generated from Alert.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { runAxe } from '@/utils/run-axe';
import { DICTIONARIES } from '@/dictionary/dictionaries';
import { Alert } from './Alert';
import textCss from '../text/Text.module.scss';

const { t } = DICTIONARIES.en;

const TITLE = 'Delivery time';
const DESCRIPTION = 'We deliver between 10:00 and 14:00.';

describe('Alert', () => {
    it.each([
        { type: 'error', role: 'alert' },
        { type: 'warning', role: 'alert' },
        { type: 'info', role: 'status' },
        { type: 'success', role: 'status' },
    ] as const)('renders a $type alert as $role with its title and description', ({ type, role }) => {
        render(<Alert type={type} title={TITLE} description={DESCRIPTION} />);

        const alert = screen.getByRole(role);

        expect(alert).toHaveTextContent(TITLE);
        expect(alert).toHaveTextContent(DESCRIPTION);
    });

    it('titles itself with a level 2 heading by default, and another level with titleLevel', () => {
        const { rerender } = render(<Alert title={TITLE} description={DESCRIPTION} />);

        const defaultHeading = screen.getByRole('heading', { level: 2, name: TITLE });

        expect(defaultHeading).toBeInTheDocument();

        rerender(<Alert title={TITLE} titleLevel={4} description={DESCRIPTION} />);

        const levelFourHeading = screen.getByRole('heading', { level: 4, name: TITLE });

        expect(levelFourHeading).toBeInTheDocument();
    });

    it('wraps its description in a muted Text', () => {
        render(<Alert title={TITLE} description={DESCRIPTION} />);

        const description = screen.getByRole('paragraph');

        expect(description).toHaveTextContent(DESCRIPTION);
        expect(description).toHaveClass(textCss.text, textCss.muted);
    });

    it('wraps a description with inline markup in one muted Text', () => {
        render(
            <Alert
                title={TITLE}
                description={
                    <>
                        We deliver <strong>between 10:00 and 14:00</strong>.
                    </>
                }
            />,
        );

        const description = screen.getByRole('paragraph');
        const emphasis = screen.getByText('between 10:00 and 14:00');

        expect(description).toHaveClass(textCss.text, textCss.muted);
        expect(description).toContainElement(emphasis);
    });

    it('renders its children as they are given', () => {
        render(
            <Alert title={TITLE}>
                <ul>
                    <li>{DESCRIPTION}</li>
                </ul>
            </Alert>,
        );

        const list = screen.getByRole('list');
        const paragraph = screen.queryByRole('paragraph');

        expect(list).toHaveTextContent(DESCRIPTION);
        expect(paragraph).not.toBeInTheDocument();
    });

    it('has no close button without onClose', () => {
        render(<Alert title={TITLE} description={DESCRIPTION} />);

        const closeButton = screen.queryByRole('button', { name: t('alert.close') });

        expect(closeButton).not.toBeInTheDocument();
    });

    it('calls onClose when its close button is clicked', async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        render(<Alert title={TITLE} onClose={onClose} description={DESCRIPTION} />);

        const closeButton = screen.getByRole('button', { name: t('alert.close') });

        await user.click(closeButton);

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('adds its className to the alert', () => {
        render(<Alert title={TITLE} className="custom-alert" description={DESCRIPTION} />);

        const alert = screen.getByRole('status');

        expect(alert).toHaveClass('custom-alert');
    });

    it('passes its props on to the alert', () => {
        render(<Alert id="delivery" title={TITLE} description={DESCRIPTION} />);

        const alert = screen.getByRole('status');

        expect(alert).toHaveAttribute('id', 'delivery');
    });

    it('has no accessibility violations', async () => {
        render(<Alert title={TITLE} description={DESCRIPTION} onClose={jest.fn()} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
