// Opens a ready-to-send Gmail compose window addressed to the portfolio owner.
export function gmailCompose(to, subject = 'Hello from your portfolio') {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to, su: subject })
  return `https://mail.google.com/mail/?${params.toString()}`
}
