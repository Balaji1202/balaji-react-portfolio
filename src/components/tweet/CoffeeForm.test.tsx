import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CoffeeCard } from './CoffeeCard';
import { CoffeeForm } from './CoffeeForm';

async function fillAndSend() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Your message'), 'Hello there');
  await user.type(screen.getByLabelText('Contact handle'), '@someone');
  await user.click(screen.getByRole('button', { name: 'Send' }));
}

describe('CoffeeForm', () => {
  it('posts the form to Netlify and reports success', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const onSubmitted = vi.fn();
    render(<CoffeeForm onSubmitted={onSubmitted} />);

    await fillAndSend();

    expect(onSubmitted).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledWith('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'form-name=coffee-with-me&message=Hello+there&contact=%40someone',
    });
  });

  it('shows the thank-you message in the coffee card once sent', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 200 })));
    render(<CoffeeCard />);

    await fillAndSend();

    expect(await screen.findByText(/Will get back to you shortly/)).toBeInTheDocument();
  });

  it('shows an error and lets the visitor retry when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 500 })));
    const onSubmitted = vi.fn();
    render(<CoffeeForm onSubmitted={onSubmitted} />);

    await fillAndSend();

    expect(await screen.findByRole('alert')).toHaveTextContent("That didn't go through");
    expect(onSubmitted).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Send' })).toBeEnabled();
  });
});
