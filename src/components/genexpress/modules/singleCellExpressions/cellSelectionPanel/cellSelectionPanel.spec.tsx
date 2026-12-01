import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import CellSelectionPanel from './cellSelectionPanel';

describe('CellSelectionPanel', () => {
    it('shows nothing when no cells are selected', () => {
        const { container } = render(
            <CellSelectionPanel selectedCount={0} onClear={vi.fn()} isComparing={false} />,
        );

        expect(container).toBeEmptyDOMElement();
    });

    it('compares the selection with the chosen reference', () => {
        const onCompare = vi.fn();
        render(
            <CellSelectionPanel
                selectedCount={12}
                onCompare={onCompare}
                onClear={vi.fn()}
                isComparing={false}
            />,
        );

        expect(screen.getByText('12 cells selected')).toBeInTheDocument();
        // Choosing a reference doesn't compare yet; Go does, same time points by default.
        fireEvent.click(screen.getByRole('button', { name: 'Go' }));
        fireEvent.click(screen.getByRole('button', { name: 'All other cells' }));
        expect(onCompare).toHaveBeenCalledTimes(1);
        fireEvent.click(screen.getByRole('button', { name: 'Go' }));
        expect(onCompare.mock.calls).toEqual([['withinTime'], ['rest']]);
    });

    it('disables same time points when the selection holds whole time points', () => {
        render(
            <CellSelectionPanel
                selectedCount={12}
                onCompare={vi.fn()}
                onClear={vi.fn()}
                isComparing={false}
                hasSameTimeReference={false}
            />,
        );

        expect(screen.getByRole('button', { name: 'Same time points' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'All other cells' })).toBeEnabled();
        expect(screen.getByRole('button', { name: 'All other cells' })).toHaveAttribute(
            'aria-pressed',
            'true',
        );
    });
});
