import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const { send, openMailDraft } = vi.hoisted(() => ({ send: vi.fn(), openMailDraft: vi.fn() }));
vi.mock('@emailjs/browser', () => ({ default: { init: vi.fn(), send } }));
vi.mock('../../../utils/mailDraft', async (original) => ({ ...(await original()), openMailDraft }));

import InquiryConsole from '../InquiryConsole';

const MESSAGE = "I'd like to talk about R&D and/or pricing";

const fillAndSend = () => {
  const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  type('Your name', "Anna O'Neil");
  type('Email address', 'anna@example.com');
  type('Message', MESSAGE);
  fireEvent.click(screen.getByRole('button', { name: /send message/i }));
};

describe('InquiryConsole', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 'service');
    vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'template');
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    send.mockReset();
    openMailDraft.mockReset();
  });

  it('sends the message as the visitor typed it and confirms', async () => {
    send.mockResolvedValue({ status: 200 });
    render(<InquiryConsole />);
    fillAndSend();
    expect(await screen.findByRole('status')).toHaveTextContent(/message sent/i);
    expect(send.mock.calls[0][2]).toMatchObject({ from_name: "Anna O'Neil", message: MESSAGE });
    expect(screen.getByLabelText('Message')).toHaveValue('');
  });

  it('never claims success when sending fails, and keeps the message', async () => {
    send.mockRejectedValue(new Error('network'));
    render(<InquiryConsole />);
    fillAndSend();
    expect(await screen.findByRole('alert')).toHaveTextContent(/not been sent yet/i);
    expect(screen.queryByText(/message sent/i)).toBeNull();
    expect(screen.getByLabelText('Message')).toHaveValue(MESSAGE);
    expect(openMailDraft.mock.calls[0][0].body).toContain(MESSAGE);
  });

  it('opens an email draft without claiming success when the email service is not set up', async () => {
    vi.stubEnv('VITE_EMAILJS_SERVICE_ID', '');
    render(<InquiryConsole />);
    fillAndSend();
    await waitFor(() => expect(openMailDraft).toHaveBeenCalledTimes(1));
    expect(send).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(/not been sent yet/i);
  });
});
