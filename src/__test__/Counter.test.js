// Counter.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from '../components/Counter';

describe('Counter Component', () => {
  test('renders with initial value', () => {
    render(<Counter initialValue={0} />);
    expect(screen.getByText('Counter: 0')).toBeInTheDocument();
});

  test('increments count when increment button is clicked', () => {
    render(<Counter initialValue={0} step={1} />);
    const incrementBtn = screen.getByRole('button', { name: '+ 1' });
    fireEvent.click(incrementBtn);
    expect(screen.getByText('Counter: 1')).toBeInTheDocument();
  });

  test('decrements count when decrement button is clicked', () => {
    render(<Counter initialValue={5} />);
    const decrementBtn = screen.getByTestId('decrement-btn');
    
    fireEvent.click(decrementBtn);
    expect(screen.getByText('Counter: 4')).toBeInTheDocument();
  });

  test('does not go below 0', () => {
    render(<Counter initialValue={0} />);
    const decrementBtn = screen.getByTestId('decrement-btn');
    
    fireEvent.click(decrementBtn);
    expect(screen.getByText('Counter: 0')).toBeInTheDocument();
    expect(decrementBtn).toBeDisabled();
  });

  test('resets to initial value', () => {
    render(<Counter initialValue={3} />);
    const incrementBtn = screen.getByTestId('increment-btn');
    const resetBtn = screen.getByTestId('reset-btn');
    
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    expect(screen.getByText('Counter: 5')).toBeInTheDocument();
    
    fireEvent.click(resetBtn);
    expect(screen.getByText('Counter: 3')).toBeInTheDocument();
  });
});