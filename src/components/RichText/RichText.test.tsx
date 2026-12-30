import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';

import { RichText } from '.';

it('renders paragraphs, bold text and links', () => {
    const text = 'Some **bold** text, 2 * 2 ** 2.\n\nSee [the site](https://example.com/a).';
    const { container } = render(<RichText content={[{ label: 'Title', text }]} />);

    expect(container.querySelectorAll('p')).toHaveLength(2);
    expect(container.querySelector('strong')).toHaveTextContent('bold');
    expect(screen.getByRole('link', { name: 'the site' })).toHaveAttribute('href', 'https://example.com/a');
    expect(container).toHaveTextContent('Some bold text, 2 * 2 ** 2.See the site.', { normalizeWhitespace: true });
});
