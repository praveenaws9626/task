import { fireEvent, render, screen } from '@testing-library/react';
import QuickSelectButtons from '@/components/QuickSelectButtons';

describe('QuickSelectButtons', () => {
  it('renders both quick select buttons', () => {
    render(<QuickSelectButtons onSelect={jest.fn()} />);

    expect(
      screen.getByRole('button', { name: 'Tesla Model 3 Performance' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Ford Ranger Raptor' })
    ).toBeInTheDocument();
  });

  it('calls onSelect with tesla selection', () => {
    const onSelect = jest.fn();
    render(<QuickSelectButtons onSelect={onSelect} />);

    fireEvent.click(screen.getByRole('button', { name: 'Tesla Model 3 Performance' }));

    expect(onSelect).toHaveBeenCalledWith({
      make: 'tesla',
      model: 'Model 3',
      badge: 'Performance'
    });
  });

  it('calls onSelect with ford selection', () => {
    const onSelect = jest.fn();
    render(<QuickSelectButtons onSelect={onSelect} />);

    fireEvent.click(screen.getByRole('button', { name: 'Ford Ranger Raptor' }));

    expect(onSelect).toHaveBeenCalledWith({
      make: 'ford',
      model: 'Ranger',
      badge: 'Raptor'
    });
  });
});