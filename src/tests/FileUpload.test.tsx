import { fireEvent, render, screen } from '@testing-library/react';
import FileUpload from '@/components/FileUpload';

describe('FileUpload', () => {
  it('renders file input', () => {
    render(<FileUpload onChange={jest.fn()} />);

    expect(screen.getByLabelText('Logbook (plain text)')).toBeInTheDocument();
  });

  it('calls onChange with selected file', () => {
    const onChange = jest.fn();
    render(<FileUpload onChange={onChange} />);

    const file = new File(['content'], 'logbook.txt', { type: 'text/plain' });
    const input = screen.getByLabelText('Logbook (plain text)');

    fireEvent.change(input, {
      target: { files: [file] }
    });

    expect(onChange).toHaveBeenCalledWith(file);
  });

  it('calls onChange with null when no file is selected', () => {
    const onChange = jest.fn();
    render(<FileUpload onChange={onChange} />);

    const input = screen.getByLabelText('Logbook (plain text)');

    fireEvent.change(input, {
      target: { files: [] }
    });

    expect(onChange).toHaveBeenCalledWith(null);
  });
});