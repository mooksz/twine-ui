import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import css from './Tabs.module.scss';
import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import type { WithoutStyle } from '@/types/without-style';

type TabsTab = {
    value: string;
    label: ReactNode;
    content: ReactNode;
    disabled?: boolean;
};

type TabsBaseUIProps = Omit<WithoutStyle<BaseTabs.Root.Props>, 'children' | 'orientation'>;

type TabsProps = {
    tabs: TabsTab[];
    className?: string;
} & TabsBaseUIProps;

export function Tabs(props: Readonly<TabsProps>) {
    const { tabs, className, ...rest } = props;

    return (
        <BaseTabs.Root className={clsx(css.tabs, className)} {...rest}>
            <BaseTabs.List className={css.list}>
                {tabs.map(tab => (
                    <BaseTabs.Tab key={tab.value} value={tab.value} disabled={tab.disabled} className={css.tab}>
                        {tab.label}
                    </BaseTabs.Tab>
                ))}
                {/* Positioned from the --active-tab-* variables Base UI sets on it for the selected tab */}
                <BaseTabs.Indicator className={css.indicator} />
            </BaseTabs.List>
            {tabs.map(tab => (
                <BaseTabs.Panel key={tab.value} value={tab.value} className={css.panel}>
                    {tab.content}
                </BaseTabs.Panel>
            ))}
        </BaseTabs.Root>
    );
}
