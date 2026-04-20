import { render, screen } from '@testing-library/react';
import SubmissionResult from '@/components/SubmissionResult';

describe('SubmissionResult', () => {
  it('renders submitted values and logbook content', () => {
    render(
      <SubmissionResult
        result={{
          make: 'tesla',
          model: 'Model 3',
          badge: 'Performance',
          logbookContent: 'Service completed'
        }}
      />
    );

    expect(screen.getByText('Submission Result')).toBeInTheDocument();
    expect(screen.getByText(/Make:/)).toBeInTheDocument();
    expect(screen.getByText(/Model:/)).toBeInTheDocument();
    expect(screen.getByText(/Badge:/)).toBeInTheDocument();
    expect(screen.getByText('Service completed')).toBeInTheDocument();
  });
});