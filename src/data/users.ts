export interface Credentials {
  username: string;
  password: string;
}

// Public demo credentials published by the SauceDemo site.
export const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
} as const satisfies Record<string, Credentials>;
