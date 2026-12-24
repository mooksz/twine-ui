// Generated from ImageGrid.spec.tsx by `pnpm jest:sync`: edit that file, not this one.
import { render, screen } from '@testing-library/react';
import { runAxe } from '@/utils/run-axe';
import { ImageGrid } from './ImageGrid';
import css from './ImageGrid.module.scss';

const IMAGES = [
    { src: '/images/first.jpg', alt: 'A square image', width: 600, height: 600 },
    { src: '/images/second.jpg', alt: 'A portrait image', width: 600, height: 900 },
    { src: '/images/third.jpg', alt: 'A landscape image', width: 900, height: 600 },
];

const ALTS = ['A square image', 'A portrait image', 'A landscape image'];

describe('ImageGrid', () => {
    it('renders every image with its alt, in order, in the grid layout', () => {
        render(<ImageGrid images={IMAGES} />);

        const images = screen.getAllByRole('img');

        expect(images.map(image => image.getAttribute('alt'))).toEqual(ALTS);
    });

    it('renders every image with its alt, in order, in the masonry layout', () => {
        render(<ImageGrid layout="masonry" images={IMAGES} />);

        const images = screen.getAllByRole('img');

        expect(images.map(image => image.getAttribute('alt'))).toEqual(ALTS);
    });

    it('lays the images out as even tiles by default', () => {
        render(<ImageGrid images={IMAGES} />);

        const list = screen.getByRole('list');

        expect(list).toHaveClass(css.grid);
    });

    it('lays the images out as masonry with layout masonry', () => {
        render(<ImageGrid layout="masonry" images={IMAGES} />);

        const list = screen.getByRole('list');

        expect(list).toHaveClass(css.masonry);
    });

    it('makes its root the container the masonry rows measure', () => {
        render(<ImageGrid layout="masonry" images={IMAGES} />);

        const imageGrid = screen.getByRole('list').parentElement;

        expect(imageGrid).toHaveClass(css['masonry-container']);
    });

    it('leaves its root a plain element in the grid layout', () => {
        render(<ImageGrid images={IMAGES} />);

        const imageGrid = screen.getByRole('list').parentElement;

        expect(imageGrid).not.toHaveClass(css['masonry-container']);
    });

    it('makes each image as many masonry rows tall as its size needs', () => {
        render(<ImageGrid layout="masonry" images={IMAGES} />);

        const items = screen.getAllByRole('listitem');

        expect(items.map(item => getComputedStyle(item).gridRowEnd)).toEqual(['span 105', 'span 155', 'span 72']);
        expect(items.filter(item => item.hasAttribute('style'))).toHaveLength(0);
    });

    it('leaves the rows of even tiles to the grid', () => {
        render(<ImageGrid images={IMAGES} />);

        const items = screen.getAllByRole('listitem');

        expect(items.map(item => getComputedStyle(item).gridRowEnd)).toEqual(['auto', 'auto', 'auto']);
    });

    it('crops the images to even tiles in the grid layout', () => {
        render(<ImageGrid images={IMAGES} />);

        const image = screen.getByAltText('A portrait image');

        expect(image).toHaveClass(css['grid-image']);
    });

    it('fills each image to its masonry rows in the masonry layout', () => {
        render(<ImageGrid layout="masonry" images={IMAGES} />);

        const image = screen.getByAltText('A portrait image');

        expect(image).toHaveClass(css['masonry-image']);
    });

    it('shows one column on a phone, two from Tablet and three from Laptop by default', () => {
        render(<ImageGrid images={IMAGES} />);

        const list = screen.getByRole('list');

        expect(list).toHaveClass(
            css['columns-1'],
            css['phablet-columns-1'],
            css['tablet-columns-2'],
            css['laptop-columns-3'],
            css['desktop-columns-3'],
        );
    });

    it('shows the columns of a phone on Phablet and those of Laptop on Desktop by default', () => {
        render(<ImageGrid images={IMAGES} columns={2} columnsLaptop={4} />);

        const list = screen.getByRole('list');

        expect(list).toHaveClass(css['phablet-columns-2'], css['desktop-columns-4']);
    });

    it('shows the columns passed per screen size', () => {
        render(
            <ImageGrid
                images={IMAGES}
                columns={2}
                columnsPhablet={3}
                columnsTablet={3}
                columnsLaptop={4}
                columnsDesktop={4}
            />,
        );

        const list = screen.getByRole('list');

        expect(list).toHaveClass(
            css['columns-2'],
            css['phablet-columns-3'],
            css['tablet-columns-3'],
            css['laptop-columns-4'],
            css['desktop-columns-4'],
        );
    });

    it('sizes the images for the columns passed', () => {
        render(<ImageGrid images={IMAGES} columnsDesktop={4} />);

        const image = screen.getByAltText('A square image');

        expect(image).toHaveAttribute(
            'sizes',
            '(min-width: 1200px) 16.25rem, (min-width: 1120px) 22rem, (min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw',
        );
    });

    it('sizes the images for one, two or three columns by default', () => {
        render(<ImageGrid images={IMAGES} />);

        const image = screen.getByAltText('A square image');

        expect(image).toHaveAttribute(
            'sizes',
            '(min-width: 1120px) 22rem, (min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw',
        );
    });

    it('sizes the images with the sizes passed', () => {
        render(<ImageGrid images={IMAGES} sizes="20rem" />);

        const image = screen.getByAltText('A square image');

        expect(image).toHaveAttribute('sizes', '20rem');
    });

    it('renders an image from a static import', () => {
        render(
            <ImageGrid
                images={[{ src: { src: '/images/imported.jpg', width: 800, height: 600 }, alt: 'An imported image' }]}
            />,
        );

        const image = screen.getByAltText('An imported image');

        expect(image).toBeInTheDocument();
    });

    it('takes the masonry rows of a static import from its size', () => {
        render(
            <ImageGrid
                layout="masonry"
                images={[{ src: { src: '/images/imported.jpg', width: 800, height: 600 }, alt: 'An imported image' }]}
            />,
        );

        const item = screen.getByRole('listitem');

        expect(item).toHaveStyle({ gridRowEnd: 'span 80' });
    });

    it('passes the props of each image on to it', () => {
        render(<ImageGrid images={[{ ...IMAGES[0], loading: 'eager' }]} />);

        const image = screen.getByAltText('A square image');

        expect(image).toHaveAttribute('loading', 'eager');
    });

    it('adds the class name of an image to its layout class', () => {
        render(<ImageGrid images={[{ ...IMAGES[0], className: 'extra' }]} />);

        const image = screen.getByAltText('A square image');

        expect(image).toHaveClass(css['grid-image'], 'extra');
    });

    it('passes its props on to its root element', () => {
        render(<ImageGrid images={IMAGES} id="gallery" className="extra" />);

        const imageGrid = screen.getByRole('list').parentElement;

        expect(imageGrid).toHaveAttribute('id', 'gallery');
        expect(imageGrid).toHaveClass('extra');
    });

    it('has no accessibility violations', async () => {
        render(<ImageGrid images={IMAGES} />);

        const results = await runAxe();

        expect(results).toHaveNoViolations();
    });
});
