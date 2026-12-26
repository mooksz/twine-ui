import type { Meta, StoryObj } from '@storybook/nextjs';
import { ExampleGroup } from '@/.storybook/components/example-group/ExampleGroup';
import { LabeledExample } from '@/.storybook/components/labeled-example/LabeledExample';
import { StoryExplanation } from '@/.storybook/components/story-explanation/StoryExplanation';
import { Pagination } from './Pagination';

const meta = {
    title: 'Atoms/Pagination',
    component: Pagination,
    args: {
        pageSize: 10,
        totalItems: 50,
    },
    parameters: {
        nextjs: { appDirectory: true, navigation: { pathname: '/products' } },
    },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    tags: ['!dev'],
    parameters: {
        nextjs: { appDirectory: true, navigation: { pathname: '/products', query: { page: '3' } } },
    },
};

export const States: Story = {
    parameters: {
        nextjs: { appDirectory: true, navigation: { pathname: '/products', query: { page: '3' } } },
        pseudo: {
            hover: '[data-state="hover"] a',
            focusVisible: '[data-state="focus"] a',
        },
    },
    render: args => (
        <>
            <StoryExplanation>
                Every link in a state at once: the pages, the current page and previous and next.
            </StoryExplanation>
            <ExampleGroup layout="stacked">
                <LabeledExample label="default">
                    <Pagination {...args} />
                </LabeledExample>
                <LabeledExample label="hover">
                    <Pagination {...args} aria-label="Pagination, hover" data-state="hover" />
                </LabeledExample>
                <LabeledExample label="focus">
                    <Pagination {...args} aria-label="Pagination, focus" data-state="focus" />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const FirstPage: Story = {
    render: args => (
        <>
            <StoryExplanation>
                The page comes from the URL: without a page param, the first page is current. Previous is left out on
                the first page.
            </StoryExplanation>
            <Pagination {...args} />
        </>
    ),
};

export const LastPage: Story = {
    parameters: {
        nextjs: { appDirectory: true, navigation: { pathname: '/products', query: { page: '5' } } },
    },
    render: args => (
        <>
            <StoryExplanation>Next is left out on the last page.</StoryExplanation>
            <Pagination {...args} />
        </>
    ),
};

export const ManyPages: Story = {
    args: { totalItems: 200 },
    parameters: {
        nextjs: { appDirectory: true, navigation: { pathname: '/products', query: { page: '10' } } },
    },
    render: args => (
        <>
            <StoryExplanation>
                With many pages, the first, the last and the pages next to the current one show, and an ellipsis takes
                the place of the pages left out.
            </StoryExplanation>
            <Pagination {...args} />
        </>
    ),
};

export const OnePage: Story = {
    args: { totalItems: 8 },
    render: args => (
        <>
            <StoryExplanation>When everything fits on one page, it renders nothing.</StoryExplanation>
            <Pagination {...args} />
        </>
    ),
};

export const QueryKey: Story = {
    parameters: {
        nextjs: {
            appDirectory: true,
            navigation: { pathname: '/products', query: { page: '2', reviews: '4' } },
        },
    },
    render: args => (
        <>
            <StoryExplanation>
                Each Pagination reads and writes the search param its queryKey names, page by default, and keeps the
                others. So two lists on one page each get their own: here the products are on page 2 and the reviews on
                page 4, and a link in one keeps the other&apos;s page.
            </StoryExplanation>
            <ExampleGroup layout="stacked">
                <LabeledExample label="products (page)">
                    <Pagination {...args} aria-label="Products pagination" />
                </LabeledExample>
                <LabeledExample label="reviews (queryKey reviews)">
                    <Pagination {...args} queryKey="reviews" aria-label="Reviews pagination" />
                </LabeledExample>
            </ExampleGroup>
        </>
    ),
};

export const PageOutOfRange: Story = {
    parameters: {
        nextjs: { appDirectory: true, navigation: { pathname: '/products', query: { page: '99' } } },
    },
    render: args => (
        <>
            <StoryExplanation>
                It shows the URL as it is, so a page that doesn&apos;t exist, here ?page=99 of 5, marks no page as
                current. Previous and next only show on a page that exists, so both are left out; the first and the last
                page still lead back. Handle the invalid page itself in the app, for example with a 404.
            </StoryExplanation>
            <Pagination {...args} />
        </>
    ),
};
