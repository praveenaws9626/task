import { fireEvent, render, screen } from '@testing-library/react';
import SelectField from '@/components/SelectField';

describe('SelectField', () => {
  it('renders label and placeholder', () => {
    render(
      <SelectField
        id="make"
        label="Make"
        value=""
        placeholder="Select make"
        options={['ford', 'bmw']}
        onChange={jest.fn()}
      />
    );

    expect(screen.getByLabelText('Make')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Select make' })).toBeInTheDocument();
  });

  it('renders provided options', () => {
    render(
      <SelectField
        id="make"
        label="Make"
        value=""
        placeholder="Select make"
        options={['ford', 'bmw']}
        onChange={jest.fn()}
      />
    );

    expect(screen.getByRole('option', { name: 'ford' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'bmw' })).toBeInTheDocument();
  });

  it('calls onChange when selection changes', () => {
    const onChange = jest.fn();

    render(
      <SelectField
        id="make"
        label="Make"
        value=""
        placeholder="Select make"
        options={['ford', 'bmw']}
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText('Make'), {
      target: { value: 'bmw' }
    });

    expect(onChange).toHaveBeenCalledWith('bmw');
  });

  it('supports disabled state', () => {
    render(
      <SelectField
        id="model"
        label="Model"
        value=""
        placeholder="Select model"
        options={[]}
        onChange={jest.fn()}
        disabled
      />
    );

    expect(screen.getByLabelText('Model')).toBeDisabled();
  });
});